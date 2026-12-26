//! End to end removal of the tool caches of ADR 0004, only in temporary homes.
use inodune_clean::{
    executor::{execute, ExecutionOptions, ExecutionReport, FileStatus},
    plan::{Action, PlanSession},
};
use inodune_core::{
    detectors::{cleanable, Bases, DETECTORS},
    scan::{scan_with_bases, ApprovedRoot, ScanControl, ScanLimits, ScanSnapshot, ScopeKind},
    Risk, SupportedAction,
};
use std::{fs, path::Path, sync::Arc};

fn put(home: &Path, rel: &str, content: &str) {
    let path = home.join(rel);
    fs::create_dir_all(path.parent().unwrap()).unwrap();
    fs::write(path, content).unwrap();
}
fn analyse(home: &Path) -> Arc<ScanSnapshot> {
    Arc::new(
        scan_with_bases(
            &[ApprovedRoot::open(home, ScopeKind::Projects).unwrap()],
            &ScanControl::default(),
            &ScanLimits::default(),
            Bases {
                home: Some(home.into()),
                cache: Some(home.join(".cache")),
                data: Some(home.join(".local/share")),
            },
            |_| {},
        )
        .unwrap(),
    )
}
fn id(snapshot: &ScanSnapshot, detector: &str) -> String {
    let item = snapshot
        .candidates
        .iter()
        .find(|c| c.detector_id == detector);
    item.unwrap_or_else(|| panic!("{detector}")).id.clone()
}
fn clean(
    home: &Path,
    snapshot: &Arc<ScanSnapshot>,
    detector: &str,
    action: Action,
) -> ExecutionReport {
    let plan = PlanSession::prepare(snapshot.clone(), &[id(snapshot, detector)], action).unwrap();
    let hash = plan.view().hash;
    execute(
        plan.consume(&hash).unwrap(),
        &ExecutionOptions {
            trash_directory: Some(home.join(".local/share/Trash")),
            history_directory: Some(home.join("state/reports")),
        },
        &ScanControl::default(),
        |_| {},
    )
}

#[test]
fn a_browser_profile_with_a_login_survives_the_permanent_removal_of_the_browsers() {
    let temp = tempfile::tempdir().unwrap();
    let home = temp.path();
    let base = ".cache/ms-playwright";
    put(
        home,
        &format!("{base}/chromium-1/INSTALLATION_COMPLETE"),
        "",
    );
    put(
        home,
        &format!("{base}/chromium-1/chrome-linux/chrome"),
        "elf",
    );
    put(
        home,
        &format!("{base}/mcp-chrome/Default/Cookies"),
        "session",
    );
    let report = clean(
        home,
        &analyse(home),
        "playwright.browsers",
        Action::Permanent,
    );
    assert!(report.complete, "{:?}", report.warnings);
    assert!(!home
        .join(base)
        .join("chromium-1/chrome-linux/chrome")
        .exists());
    assert_eq!(
        fs::read_to_string(home.join(base).join("mcp-chrome/Default/Cookies")).unwrap(),
        "session"
    );
}

#[test]
fn trashed_crates_leave_credentials_and_installed_programs_in_place() {
    let temp = tempfile::tempdir().unwrap();
    let home = temp.path();
    put(home, ".cargo/registry/cache/i/a-1.crate", "gz");
    put(
        home,
        ".cargo/credentials.toml",
        "[registry]\ntoken = \"x\"\n",
    );
    put(home, ".cargo/bin/tool", "elf");
    let report = clean(home, &analyse(home), "cargo.registry-cache", Action::Trash);
    assert!(report.complete, "{:?}", report.warnings);
    assert_eq!(report.items[0].files[0].status, FileStatus::Trashed);
    assert!(!home.join(".cargo/registry/cache/i/a-1.crate").exists());
    assert!(
        home.join(".local/share/Trash/files")
            .read_dir()
            .unwrap()
            .count()
            == 1
    );
    assert!(home.join(".cargo/credentials.toml").exists() && home.join(".cargo/bin/tool").exists());
}

#[test]
fn build_output_is_kept_when_its_project_file_changes_after_the_scan() {
    let temp = tempfile::tempdir().unwrap();
    let home = temp.path();
    put(home, "app/pom.xml", "<project/>");
    put(home, "app/target/classes/A.class", "c");
    let snapshot = analyse(home);
    put(home, "app/pom.xml", "<project><!-- edited --></project>");
    let report = clean(home, &snapshot, "maven.target", Action::Permanent);
    assert!(!report.complete);
    assert!(home.join("app/target/classes/A.class").exists());
}

#[test]
fn managed_caches_never_become_a_plan_even_if_the_scan_said_otherwise() {
    let temp = tempfile::tempdir().unwrap();
    let home = temp.path();
    put(home, ".cache/composer/files/a.zip", "zip");
    let honest = analyse(home);
    let item = id(&honest, "composer.cache");
    let plan = |snapshot: ScanSnapshot| {
        PlanSession::prepare(
            Arc::new(snapshot),
            std::slice::from_ref(&item),
            Action::Trash,
        )
        .map(|_| ())
    };
    assert!(plan((*honest).clone()).is_ok());
    for detector in DETECTORS.iter().filter(|d| cleanable(d.id).is_none()) {
        let mut forged = (*honest).clone();
        let candidate = forged.candidates.iter_mut().find(|c| c.id == item).unwrap();
        candidate.detector_id = detector.id.into();
        candidate.risk = Risk::Review;
        candidate.supported_action = SupportedAction::ReviewedCacheContents;
        assert!(plan(forged).is_err(), "{}", detector.id);
    }
}

/// Reference for the estimate that refuses a plan before it starts.
#[test]
fn the_journal_of_a_cleanup_stays_below_the_estimate_and_keeps_every_path() {
    for action in [Action::Permanent, Action::Trash] {
        let temp = tempfile::tempdir().unwrap();
        let home = temp.path();
        for n in 0..40 {
            put(
                home,
                &format!(".cache/composer/files/vendor/package-{n:02}/ação.zip"),
                "zip",
            );
        }
        let report = clean(home, &analyse(home), "composer.cache", action);
        assert!(report.complete, "{:?}", report.warnings);
        let journal = fs::read_to_string(report.journal_path.unwrap()).unwrap();
        let mut bytes = 0;
        for line in journal
            .lines()
            .filter(|l| !l.contains("\"plan\"") && !l.contains("\"finished\""))
        {
            bytes += line.len() + 1;
        }
        let root = home.as_os_str().len();
        let path = root + 1 + ".cache/composer/files/vendor/package-00/ação.zip".len();
        let extra = if action == Action::Trash { 200 } else { 0 };
        let estimate = 40 * (2 * path + root + 520 + extra);
        assert!(bytes <= estimate, "{action:?}: {bytes} > {estimate}");
        assert!(
            bytes * 2 > estimate,
            "{action:?}: {bytes} far below {estimate}"
        );
        for n in 0..40 {
            assert!(journal.contains(&format!("package-{n:02}/ação.zip")));
        }
    }
}

/// The marker tells Cargo or Playwright "this entry is complete": when it has
/// to stay, removing the rest would leave a broken entry that still looks good.
#[test]
fn an_entry_whose_completion_marker_stays_is_not_touched() {
    for action in [Action::Permanent, Action::Trash] {
        let temp = tempfile::tempdir().unwrap();
        let home = temp.path();
        let base = ".cargo/registry/src/i";
        for name in ["a-1", "b-1"] {
            put(home, &format!("{base}/{name}/.cargo-ok"), "{}");
            put(home, &format!("{base}/{name}/src/lib.rs"), "//");
        }
        let snapshot = analyse(home);
        put(home, &format!("{base}/a-1/.cargo-ok"), "{\"v\":1}");
        let report = clean(home, &snapshot, "cargo.registry-src", action);
        assert!(!report.complete);
        assert!(home.join(base).join("a-1/.cargo-ok").exists());
        assert!(
            home.join(base).join("a-1/src/lib.rs").exists(),
            "{action:?}"
        );
        assert!(!home.join(base).join("b-1/src/lib.rs").exists());
    }
}
