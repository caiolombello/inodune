//! Tool caches recognised by their documented default location (ADR 0004).
//! Everything lives in a temporary folder that plays the user's home.
use inodune_core::{
    detectors::Bases,
    scan::{
        scan_with_bases, ApprovedRoot, ScanControl, ScanLimits, ScanSnapshot, ScannedTarget,
        ScopeKind,
    },
    Candidate, Risk, SupportedAction,
};
use std::{fs, os::unix::fs::PermissionsExt, path::Path};

const PRIVATE_KEY: &str =
    "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASC\n-----END PRIVATE KEY-----\n";

struct Home(tempfile::TempDir);
impl Home {
    fn new() -> Self {
        let home = Self(tempfile::tempdir().unwrap());
        fs::set_permissions(home.path(), fs::Permissions::from_mode(0o700)).unwrap();
        home
    }
    fn path(&self) -> &Path {
        self.0.path()
    }
    fn put(&self, rel: &str, content: impl AsRef<[u8]>) -> &Self {
        let path = self.path().join(rel);
        fs::create_dir_all(path.parent().unwrap()).unwrap();
        fs::write(path, content).unwrap();
        self
    }
    fn bases(&self) -> Bases {
        Bases {
            home: Some(self.path().into()),
            cache: Some(self.path().join(".cache")),
            data: Some(self.path().join(".local/share")),
        }
    }
    fn scan_from(&self, rel: &str) -> ScanSnapshot {
        let root = ApprovedRoot::open(&self.path().join(rel), ScopeKind::Projects).unwrap();
        scan_with_bases(
            &[root],
            &ScanControl::default(),
            &ScanLimits::default(),
            self.bases(),
            |_| {},
        )
        .unwrap()
    }
    fn scan(&self) -> ScanSnapshot {
        self.scan_from("")
    }
}
fn only<'a>(snapshot: &'a ScanSnapshot, id: &str) -> &'a Candidate {
    let found: Vec<_> = snapshot
        .candidates
        .iter()
        .filter(|c| c.detector_id == id)
        .collect();
    assert_eq!(found.len(), 1, "{id}: {:#?}", snapshot.candidates);
    found[0]
}
fn manifest(snapshot: &ScanSnapshot, id: &str) -> Vec<String> {
    let target: &ScannedTarget = &snapshot.targets[&only(snapshot, id).id];
    target
        .files
        .iter()
        .map(|(path, _)| path.to_string_lossy().trim_start_matches("./").to_owned())
        .collect()
}
#[track_caller]
fn reviewable(snapshot: &ScanSnapshot, id: &str) {
    let item = only(snapshot, id);
    assert_eq!(item.risk, Risk::Review, "{}", item.reason);
    assert!(matches!(
        item.supported_action,
        SupportedAction::ReviewedCacheContents
    ));
    assert!(!item.selected_by_default);
}
#[track_caller]
fn listed_only(snapshot: &ScanSnapshot, id: &str) {
    let item = only(snapshot, id);
    assert_eq!(item.risk, Risk::Protected);
    assert!(matches!(item.supported_action, SupportedAction::None));
    assert!(!snapshot.targets.contains_key(&item.id), "{id}: manifest");
    assert!(item.logical_bytes > 0, "{id}: size not measured");
}

#[test]
fn download_caches_are_review_items_and_never_preselected() {
    let home = Home::new();
    home.put(".cargo/registry/cache/index-1/serde-1.0.0.crate", "gz")
        .put(".cargo/registry/src/index-1/serde-1.0.0/.cargo-ok", "{}")
        .put(".cargo/registry/src/index-1/serde-1.0.0/src/lib.rs", "//")
        .put(".cargo/credentials.toml", "[registry]\ntoken = \"x\"\n")
        .put(".cargo/bin/tool", "elf")
        .put(".cache/go-build/00/00aa-d", "object")
        .put(".cache/yarn/v6/npm-a-1/node_modules/a/index.js", "a")
        .put(".cache/composer/files/a/b/c.zip", "zip")
        .put(
            ".cache/mozilla/firefox/ab.default/cache2/entries/0A",
            "page",
        )
        .put(".cache/google-chrome/Default/Cache/Cache_Data/f_1", "page");
    let snapshot = home.scan();
    for id in [
        "cargo.registry-cache",
        "cargo.registry-src",
        "go.build-cache",
        "yarn.cache",
        "composer.cache",
        "firefox.cache",
        "chromium.cache",
    ] {
        reviewable(&snapshot, id);
    }
    assert!(snapshot.complete, "{:?}", snapshot.issues);
    for target in snapshot.targets.values() {
        for (path, _) in &target.files {
            assert!(!path.starts_with("./.cargo/bin"), "{path:?}");
            assert!(!path.ends_with("credentials.toml"), "{path:?}");
        }
    }
}

#[test]
fn the_npm_cache_of_the_user_is_not_attributed_to_a_project() {
    let home = Home::new();
    home.put(".npm/_cacache/content-v2/a", "x")
        .put("work/app/package.json", "{}")
        .put("work/app/.npm/_cacache/content-v2/a", "x");
    let snapshot = home.scan();
    let project_of = |suffix: &str| {
        let found: Vec<_> = snapshot
            .candidates
            .iter()
            .filter(|c| c.detector_id == "npm.cache" && c.display_path.ends_with(suffix))
            .collect();
        assert!(!found.is_empty(), "{:#?}", snapshot.candidates);
        found[0].project.clone()
    };
    let in_project = project_of("work/app/.npm/_cacache");
    assert_ne!(in_project, "Cache do usuário");
    let user = snapshot
        .candidates
        .iter()
        .find(|c| c.detector_id == "npm.cache" && !c.display_path.contains("work/app"))
        .unwrap();
    assert_eq!(user.project, "Cache do usuário");
}

#[test]
fn the_folder_name_alone_is_not_a_cache() {
    let home = Home::new();
    home.put("work/go-build/a", "x")
        .put("work/.cargo/registry/cache/i/a.crate", "x")
        .put("work/yarn/a", "x")
        .put("work/cache2/entries/a", "x")
        .put("work/.m2/repository/a.jar", "x")
        .put(".cache/other-app/Cache/a", "x")
        .put(".config/google-chrome/Default/Cookies", "x");
    let snapshot = home.scan();
    assert!(snapshot.candidates.is_empty(), "{:#?}", snapshot.candidates);
}

#[test]
fn caches_with_their_own_manager_are_listed_with_size_and_no_removal_path() {
    let home = Home::new();
    home.put(".cache/uv/archive-v0/a/m.py", "x = 1")
        .put(".cache/uv/archive-v0/a/__pycache__/m.cpython-313.pyc", "b")
        .put("go/pkg/mod/example.org/m@v1/m.go", "package m")
        .put(".local/share/pnpm/store/v10/files/00/aa", "blob")
        .put(".bun/install/cache/a@1/index.js", "a")
        .put(".gradle/caches/8.10/a.bin", "a")
        .put(".m2/repository/com/me/app/1-SNAPSHOT/app.jar", "jar")
        .put(".cache/pre-commit/repo1/.git/HEAD", "ref: x")
        .put(".cache/huggingface/hub/models--a/blobs/aa", "weights")
        .put(".cache/huggingface/token", "hf_secret")
        .put(".cache/JetBrains/IdeaIC2026.1/LocalHistory/changes", "code");
    // The Go module cache is read-only on disk; pnpm shares inodes with projects.
    let module = home.path().join("go/pkg/mod/example.org/m@v1");
    fs::set_permissions(&module, fs::Permissions::from_mode(0o555)).unwrap();
    fs::create_dir_all(home.path().join("work/node_modules/a")).unwrap();
    fs::hard_link(
        home.path().join(".local/share/pnpm/store/v10/files/00/aa"),
        home.path().join("work/linked"),
    )
    .unwrap();
    let snapshot = home.scan();
    fs::set_permissions(&module, fs::Permissions::from_mode(0o755)).unwrap();
    for id in [
        "uv.cache",
        "go.mod-cache",
        "pnpm.store",
        "bun.cache",
        "gradle.caches",
        "maven.repository",
        "pre-commit.cache",
        "huggingface.hub",
        "jetbrains.system",
    ] {
        listed_only(&snapshot, id);
    }
    // Nothing found inside them becomes an item of its own.
    assert!(!snapshot
        .candidates
        .iter()
        .any(|c| c.detector_id == "python.pycache" || c.detector_id == "git.worktree"));
    // Listing them says nothing bad about the coverage of everything else.
    assert!(snapshot.complete, "{:?}", snapshot.issues);
}

#[test]
fn a_root_inside_a_managed_cache_yields_only_the_protected_item() {
    let home = Home::new();
    home.put("go/pkg/mod/m@v1/node_modules/a/i.js", "a")
        .put("go/pkg/mod/m@v1/pkg/__pycache__/a.cpython-313.pyc", "b")
        .put("go/pkg/mod/m@v1/pkg/a.py", "x");
    let snapshot = home.scan_from("go/pkg/mod/m@v1");
    assert_eq!(snapshot.candidates.len(), 1);
    listed_only(&snapshot, "go.mod-cache");
}

#[test]
fn fuzzing_corpus_stays_out_of_the_go_build_cache() {
    let home = Home::new();
    home.put(".cache/go-build/00/00aa-d", "object")
        .put(".cache/go-build/fuzz/m/FuzzX/crash", "input");
    let snapshot = home.scan();
    reviewable(&snapshot, "go.build-cache");
    assert_eq!(
        manifest(&snapshot, "go.build-cache"),
        [".cache/go-build/00/00aa-d"]
    );
    let kept = only(&snapshot, "protected.state");
    assert!(kept.display_path.ends_with("go-build/fuzz"));
    assert!(kept.reason.contains("fuzzing"), "{}", kept.reason);
}

#[test]
fn playwright_profiles_and_unfinished_installs_stay() {
    let home = Home::new();
    home.put(".cache/ms-playwright/chromium-1/chrome-linux/chrome", "elf")
        .put(".cache/ms-playwright/chromium-1/INSTALLATION_COMPLETE", "")
        .put(
            ".cache/ms-playwright/mcp-chrome-profile/Default/Cookies",
            "session",
        )
        .put(".cache/ms-playwright/.links/abc", "/home/u/project");
    let snapshot = home.scan();
    reviewable(&snapshot, "playwright.browsers");
    // The marker goes first: a partial removal is never taken as installed.
    assert_eq!(
        manifest(&snapshot, "playwright.browsers"),
        [
            ".cache/ms-playwright/chromium-1/INSTALLATION_COMPLETE",
            ".cache/ms-playwright/chromium-1/chrome-linux/chrome",
        ]
    );
    let kept: Vec<_> = snapshot
        .candidates
        .iter()
        .filter(|c| c.detector_id == "protected.state")
        .collect();
    assert_eq!(kept.len(), 2);
}

#[test]
fn completion_marker_of_each_crate_goes_before_its_sources() {
    let home = Home::new();
    for name in ["a-1.0.0", "b-1.0.0"] {
        home.put(&format!(".cargo/registry/src/i/{name}/src/lib.rs"), "//")
            .put(&format!(".cargo/registry/src/i/{name}/.cargo-ok"), "{}");
    }
    let files = manifest(&home.scan(), "cargo.registry-src");
    let markers = files
        .iter()
        .take_while(|f| f.ends_with(".cargo-ok"))
        .count();
    assert_eq!((markers, files.len()), (2, 4), "{files:?}");
}

#[test]
fn a_credential_keeps_only_its_file_in_a_browser_cache_and_its_folder_in_sources() {
    let home = Home::new();
    let page = ".cache/mozilla/firefox/p/cache2/entries";
    home.put(&format!("{page}/AA"), "ordinary page")
        .put(&format!("{page}/BB"), PRIVATE_KEY)
        .put(".cargo/registry/src/i/tls-1/.cargo-ok", "{}")
        .put(".cargo/registry/src/i/tls-1/src/lib.rs", "//")
        .put(
            ".cargo/registry/src/i/tls-1/testdata/server.pem",
            PRIVATE_KEY,
        )
        .put(".cargo/registry/src/i/tls-1/testdata/readme", "about")
        // Names published inside packages must not protect the whole cache.
        .put(".cargo/registry/src/i/other-1/.cursor/rules", "r")
        .put(".cargo/registry/src/i/other-1/.git/HEAD", "ref")
        .put(".cargo/registry/src/i/other-1/lib.rs", "//");
    let snapshot = home.scan();
    reviewable(&snapshot, "firefox.cache");
    assert_eq!(manifest(&snapshot, "firefox.cache"), [format!("{page}/AA")]);
    reviewable(&snapshot, "cargo.registry-src");
    let files = manifest(&snapshot, "cargo.registry-src").join("\n");
    for kept in ["testdata", ".cursor", ".git/"] {
        assert!(!files.contains(kept), "{kept} in {files}");
    }
    assert!(files.contains("tls-1/src/lib.rs") && files.contains("other-1/lib.rs"));
}

#[test]
fn maven_and_gradle_outputs_need_the_project_file_and_tool_output() {
    let home = Home::new();
    home.put("java/pom.xml", "<project/>")
        .put("java/target/classes/A.class", "c")
        .put("kotlin/build.gradle.kts", "plugins {}")
        .put("kotlin/build/tmp/x", "t")
        .put("kotlin/build/libs/app.jar", "jar");
    let snapshot = home.scan();
    reviewable(&snapshot, "maven.target");
    reviewable(&snapshot, "gradle.build");
    assert_eq!(only(&snapshot, "maven.target").project, "java");
    for id in ["maven.target", "gradle.build"] {
        // The project file is evidence: a change before the cleanup cancels it.
        assert_eq!(snapshot.targets[&only(&snapshot, id).id].witnesses.len(), 1);
    }
}

#[test]
fn folders_called_build_or_target_without_evidence_are_left_alone() {
    let home = Home::new();
    home.put("a/pom.xml", "<project/>")
        .put("a/target/notes.txt", "mine")
        .put("b/build/classes/A.class", "no project file beside it")
        // A Gradle module that is itself called `build`.
        .put("c/build.gradle", "")
        .put("c/build/build.gradle", "")
        .put("c/build/tmp/x", "t")
        .put("c/build/src/A.java", "class A {}");
    let snapshot = home.scan();
    assert!(snapshot.candidates.is_empty(), "{:#?}", snapshot.candidates);
}

#[test]
fn cargo_target_wins_over_maven_in_a_mixed_project() {
    let home = Home::new();
    home.put("m/pom.xml", "<project/>")
        .put("m/Cargo.toml", "[package]\nname='m'\nversion='1.0.0'\n")
        .put("m/target/classes/A.class", "c");
    let snapshot = home.scan();
    only(&snapshot, "rust.target");
    assert!(!snapshot
        .candidates
        .iter()
        .any(|c| c.detector_id == "maven.target"));
}

/// `~/.cache` moved to another disk by a link: the folder opened by its real
/// path is still the cache that only its own tool may change.
#[test]
fn a_managed_cache_reached_by_its_real_path_is_still_protected() {
    let home = Home::new();
    home.put("disk/uv/archive/m/__pycache__/a.cpython-313.pyc", pyc())
        .put("disk/uv/archive/m/a.py", "x")
        .put("disk/uv/archive/m/node_modules/a/i.js", "a")
        .put("disk/uv/archive/m/package.json", "{}");
    std::os::unix::fs::symlink("disk", home.path().join(".cache")).unwrap();
    let snapshot = home.scan_from("disk/uv");
    assert_eq!(snapshot.candidates.len(), 1, "{:#?}", snapshot.candidates);
    listed_only(&snapshot, "uv.cache");
}
fn pyc() -> Vec<u8> {
    let mut pyc = vec![0u8; 64];
    pyc[0..4].copy_from_slice(&[0xf3, 0x0d, 13, 10]);
    pyc[16] = b'c';
    pyc
}

/// Yarn, Cargo and Playwright trust a marker inside each entry. When their
/// cache is met by another path, or only a part of it is scanned, the rules for
/// projects must not take pieces of an entry.
#[test]
fn project_rules_never_apply_inside_a_known_cache() {
    let fill = |home: &Home, base: &str| {
        let entry = format!("{base}/yarn/v6/npm-a-1/node_modules/a");
        home.put(&format!("{entry}/.yarn-metadata.json"), "{}")
            .put(&format!("{entry}/package.json"), "{}")
            .put(&format!("{entry}/node_modules/b/index.js"), "b")
            .put(&format!("{entry}/__pycache__/a.cpython-313.pyc"), pyc())
            .put(&format!("{entry}/a.py"), "x");
    };
    let moved = Home::new();
    fill(&moved, "disk");
    std::os::unix::fs::symlink("disk", moved.path().join(".cache")).unwrap();
    let usual = Home::new();
    fill(&usual, ".cache");
    for (home, root) in [
        (&moved, ""),
        (&moved, "disk"),
        (&moved, "disk/yarn"),
        (&moved, "disk/yarn/v6"),
        (&usual, ".cache/yarn"),
        (&usual, ".cache/yarn/v6"),
    ] {
        let snapshot = home.scan_from(root);
        assert_eq!(
            snapshot.candidates.len(),
            1,
            "{root}: {:#?}",
            snapshot.candidates
        );
        listed_only(&snapshot, "yarn.cache");
    }
    reviewable(&usual.scan(), "yarn.cache");
}
