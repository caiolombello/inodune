//! A loose file in the Trash (a deleted ISO, a video) is the most common large
//! Trash entry. It used to be dropped by the scanner without a candidate or an
//! issue. It follows the same rules as a folder: permanent only, origin record
//! required, sensitive names and contents protected, and the .trashinfo leaves
//! only after the file did.
//! Single test in this binary: it sets XDG_DATA_HOME for the user Trash.
use inodune_clean::{
    executor::{execute, ExecutionOptions, ExecutionReport, FileStatus},
    plan::{Action, PlanSession, TRASH_NEEDS_PERMANENT},
};
use inodune_core::scan::{scan, ApprovedRoot, ScanControl, ScanLimits, ScanSnapshot, ScopeKind};
use inodune_core::Candidate;
use std::{
    fs,
    path::{Path, PathBuf},
    sync::Arc,
};

fn trash(root: &Path) -> PathBuf {
    root.join(".local/share/Trash")
}
fn discard(root: &Path, name: &str, origin: Option<&str>, content: &[u8]) {
    let trash = trash(root);
    fs::create_dir_all(trash.join("files")).unwrap();
    fs::create_dir_all(trash.join("info")).unwrap();
    fs::write(trash.join("files").join(name), content).unwrap();
    if let Some(origin) = origin {
        fs::write(
            trash.join(format!("info/{name}.trashinfo")),
            format!(
                "[Trash Info]\nPath={}/{origin}\nDeletionDate=2026-11-02T06:00:00\n",
                root.display()
            ),
        )
        .unwrap();
    }
}
fn analyse(root: &Path) -> Arc<ScanSnapshot> {
    std::env::set_var("XDG_DATA_HOME", root.join(".local/share"));
    Arc::new(
        scan(
            &[ApprovedRoot::open(root, ScopeKind::Projects).unwrap()],
            &ScanControl::default(),
            &ScanLimits::default(),
            |_| {},
        )
        .unwrap(),
    )
}
fn entry<'a>(snapshot: &'a ScanSnapshot, name: &str) -> Option<&'a Candidate> {
    snapshot.candidates.iter().find(|c| {
        c.detector_id == "trash.entry" && c.display_path.ends_with(&format!("/files/{name}"))
    })
}
fn clean(root: &Path, plan: PlanSession) -> ExecutionReport {
    let hash = plan.view().hash;
    execute(
        plan.consume(&hash).unwrap(),
        &ExecutionOptions {
            trash_directory: Some(trash(root)),
            history_directory: Some(root.join("state/reports")),
        },
        &ScanControl::default(),
        |_| {},
    )
}

#[test]
fn loose_trash_files_are_listed_and_emptied_with_the_same_rules_as_folders() {
    // Listed with its size, never preselected, refused by a Trash plan.
    let temp = tempfile::tempdir().unwrap();
    let root = temp.path();
    discard(
        root,
        "distro.iso",
        Some("Downloads/distro.iso"),
        &[7u8; 40_960],
    );
    discard(root, "keep.mp4", Some("Videos/keep.mp4"), b"other entry");
    let snapshot = analyse(root);
    let iso = entry(&snapshot, "distro.iso").expect("a loose Trash file must be listed");
    assert!(iso.logical_bytes >= 40_960);
    assert!(!iso.selected_by_default);
    let id = iso.id.clone();
    let error = PlanSession::prepare(snapshot.clone(), std::slice::from_ref(&id), Action::Trash)
        .err()
        .expect("a Trash plan must refuse a Trash entry");
    assert_eq!(error, TRASH_NEEDS_PERMANENT);

    // Permanent plan: the file and its record leave; the other entry stays.
    let plan = PlanSession::prepare(snapshot, &[id], Action::Permanent).unwrap();
    let report = clean(root, plan);
    assert!(report.items[0].complete, "{report:?}");
    assert!(report.warnings.is_empty(), "{:?}", report.warnings);
    assert!(!trash(root).join("files/distro.iso").exists());
    assert!(!trash(root).join("info/distro.iso.trashinfo").exists());
    assert!(trash(root).join("files/keep.mp4").exists());
    assert!(trash(root).join("info/keep.mp4.trashinfo").exists());

    // Changed after the analysis: file and record both stay.
    let temp = tempfile::tempdir().unwrap();
    let root = temp.path();
    discard(root, "distro.iso", Some("Downloads/distro.iso"), b"first");
    let snapshot = analyse(root);
    let id = entry(&snapshot, "distro.iso").unwrap().id.clone();
    let plan = PlanSession::prepare(snapshot, &[id], Action::Permanent).unwrap();
    fs::write(trash(root).join("files/distro.iso"), b"changed later").unwrap();
    let report = clean(root, plan);
    assert!(!report.items[0].complete);
    assert_eq!(report.items[0].files[0].status, FileStatus::SkippedChanged);
    assert!(trash(root).join("files/distro.iso").exists());
    assert!(trash(root).join("info/distro.iso.trashinfo").exists());

    // Only the record changed: the file goes, the changed record stays.
    let temp = tempfile::tempdir().unwrap();
    let root = temp.path();
    discard(root, "distro.iso", Some("Downloads/distro.iso"), b"first");
    let snapshot = analyse(root);
    let id = entry(&snapshot, "distro.iso").unwrap().id.clone();
    let plan = PlanSession::prepare(snapshot, &[id], Action::Permanent).unwrap();
    fs::write(trash(root).join("info/distro.iso.trashinfo"), b"new record").unwrap();
    let report = clean(root, plan);
    assert!(!report.items[0].complete, "{report:?}");
    assert!(trash(root).join("info/distro.iso.trashinfo").exists());

    // Orphans, sensitive names, origins and contents, hardlinks and symlinks.
    let temp = tempfile::tempdir().unwrap();
    let root = temp.path();
    discard(root, "orphan.bin", None, b"no origin record");
    discard(root, "vault.kdbx", Some("Documents/vault.kdbx"), b"x");
    discard(root, "prod.tfstate", Some("infra/prod.tfstate"), b"{}");
    discard(root, "renamed", Some(".ssh/id_ed25519"), b"x");
    discard(
        root,
        "notes.txt",
        Some("Documents/notes.txt"),
        b"-----BEGIN OPENSSH PRIVATE KEY-----\nAAAA\n-----END OPENSSH PRIVATE KEY-----\n",
    );
    discard(root, "shared.bin", Some("Documents/shared.bin"), b"linked");
    fs::hard_link(
        trash(root).join("files/shared.bin"),
        root.join("still-in-use.bin"),
    )
    .unwrap();
    discard(root, "link", Some("Documents/link"), b"");
    fs::remove_file(trash(root).join("files/link")).unwrap();
    std::os::unix::fs::symlink(
        root.join("still-in-use.bin"),
        trash(root).join("files/link"),
    )
    .unwrap();
    let snapshot = analyse(root);
    for name in [
        "orphan.bin",
        "vault.kdbx",
        "prod.tfstate",
        "renamed",
        "notes.txt",
        "shared.bin",
        "link",
    ] {
        assert!(entry(&snapshot, name).is_none(), "{name} must stay");
    }
}
