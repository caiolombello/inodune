//! Single registry of detectors (ADR 0004). The scanner, the plan, the
//! executor, the CLI and the desktop read their allowlists from here, so an id
//! can never be cleanable in one place and unknown in another.
//!
//! Adding an entry here opens (or refuses) a deletion path: cite the official
//! source of the location and describe it in `docs/detectors.md`.
use std::path::{Component, Path, PathBuf};

/// What the project ever does with a detector's items. The scan still decides
/// per item: a `Cleanup` item with uncertain coverage is reported as protected.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Handling {
    /// Listed with its size and the official command; never removable here.
    Inventory,
    /// May enter a plan after individual review or, at low risk, in the batch.
    Cleanup,
}

/// How the executor revalidates each file right before removing it.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Validation {
    PythonBytecode,
    Thumbnail,
    CargoFingerprint,
    TerraformProvider,
    PytestNodeIds,
    /// Identity, ownership, mode and credential checks only.
    Manifest,
}

#[derive(Debug)]
pub struct Detector {
    pub id: &'static str,
    pub handling: Handling,
    pub validation: Validation,
    /// May enter the one-click batch, and only when the item is low risk.
    pub one_click: bool,
    /// Accepted by `clean --review`.
    pub reviewable: bool,
    /// A credential found inside stays in place and the rest can still go.
    /// Otherwise a credential protects the whole item.
    pub keeps_credentials: bool,
    /// Costs a long download or rebuild: the interface asks for extra care.
    pub careful: bool,
    /// File whose presence tells the tool "this entry is complete". It goes
    /// first, so an interrupted cleanup never leaves a broken entry that the
    /// tool still trusts.
    pub completion_marker: Option<&'static str>,
    pub rebuild_hint: &'static str,
    pub sources: &'static [&'static str],
}

const BASE: Detector = Detector {
    id: "",
    handling: Handling::Inventory,
    validation: Validation::Manifest,
    one_click: false,
    reviewable: false,
    keeps_credentials: false,
    careful: false,
    completion_marker: None,
    rebuild_hint: UNKNOWN_COST,
    sources: &[],
};
const CLEANUP: Detector = Detector {
    handling: Handling::Cleanup,
    ..BASE
};
/// Recreatable cache reviewed item by item, credentials preserved.
const REVIEWED: Detector = Detector {
    reviewable: true,
    keeps_credentials: true,
    rebuild_hint: "A ferramenta recria o cache; pode exigir download/recompilação.",
    ..CLEANUP
};
pub(crate) const UNKNOWN_COST: &str = "Custo não medido; revisão necessária.";

pub const DETECTORS: &[Detector] = &[
    Detector {
        id: "python.pycache",
        validation: Validation::PythonBytecode,
        one_click: true,
        rebuild_hint: "Bytecode recriado ao importar o módulo.",
        sources: &["https://docs.python.org/3/tutorial/modules.html#compiled-python-files"],
        ..CLEANUP
    },
    Detector {
        id: "thumbnails",
        validation: Validation::Thumbnail,
        one_click: true,
        rebuild_hint: "Miniaturas recriadas pelo aplicativo.",
        sources: &["https://specifications.freedesktop.org/thumbnail-spec/latest/"],
        ..CLEANUP
    },
    Detector {
        id: "trash.entry",
        one_click: true,
        rebuild_hint: "Não há reconstrução. Confira o resumo antes de confirmar.",
        sources: &["https://specifications.freedesktop.org/trash-spec/latest/"],
        ..CLEANUP
    },
    Detector {
        id: "cargo.fingerprint-json",
        validation: Validation::CargoFingerprint,
        one_click: true,
        reviewable: true,
        rebuild_hint: "Cargo regenera metadados; uma recompilação pode ser necessária.",
        sources: &["https://doc.rust-lang.org/cargo/reference/build-cache.html"],
        ..CLEANUP
    },
    Detector {
        id: "terraform.provider-package",
        validation: Validation::TerraformProvider,
        one_click: true,
        reviewable: true,
        rebuild_hint:
            "Reinstalação pelo Terraform, conforme lockfile preservado; sem estimativa de tempo/rede.",
        sources: &["https://developer.hashicorp.com/terraform/language/files/dependency-lock"],
        ..CLEANUP
    },
    Detector {
        id: "python.pytest-nodeids",
        validation: Validation::PytestNodeIds,
        reviewable: true,
        rebuild_hint: "O pytest recria o índice ao rodar a suíte; --new-first não separa arquivos vistos até então.",
        sources: &["https://docs.pytest.org/en/stable/how-to/cache.html"],
        ..CLEANUP
    },
    Detector {
        id: "rust.target",
        rebuild_hint: "Equivalente oficial: cargo clean (apenas informativo).",
        sources: &["https://doc.rust-lang.org/cargo/commands/cargo-clean.html"],
        ..REVIEWED
    },
    Detector {
        id: "python.pip-cache",
        rebuild_hint: "Equivalente oficial: pip cache purge (apenas informativo).",
        sources: &["https://pip.pypa.io/en/stable/topics/caching/"],
        ..REVIEWED
    },
    Detector {
        id: "npm.cache",
        rebuild_hint: "Equivalente oficial: npm cache clean --force (apenas informativo).",
        sources: &["https://docs.npmjs.com/cli/commands/npm-cache"],
        ..REVIEWED
    },
    Detector {
        id: "next.cache",
        sources: &["https://nextjs.org/docs/app/guides/ci-build-caching"],
        ..REVIEWED
    },
    Detector {
        id: "python.mypy-cache",
        sources: &["https://mypy.readthedocs.io/en/stable/command_line.html#incremental-mode"],
        ..REVIEWED
    },
    Detector {
        id: "python.ruff-cache",
        sources: &["https://docs.astral.sh/ruff/settings/#cache-dir"],
        ..REVIEWED
    },
    Detector {
        id: "node.modules",
        careful: true,
        sources: &["https://docs.npmjs.com/cli/configuring-npm/folders"],
        ..REVIEWED
    },
    Detector {
        id: "cargo.registry-cache",
        rebuild_hint: "O Cargo baixa as crates de novo quando precisar; sem rede, o build falha até lá.",
        sources: &["https://doc.rust-lang.org/cargo/guide/cargo-home.html"],
        ..REVIEWED
    },
    Detector {
        id: "cargo.registry-src",
        completion_marker: Some(".cargo-ok"),
        rebuild_hint: "O Cargo extrai o código de novo a partir de registry/cache ou de um novo download.",
        sources: &["https://doc.rust-lang.org/cargo/guide/cargo-home.html"],
        ..REVIEWED
    },
    Detector {
        id: "go.build-cache",
        rebuild_hint: "Equivalente oficial: go clean -cache (apenas informativo). O próximo build recompila tudo.",
        sources: &["https://pkg.go.dev/cmd/go#hdr-Build_and_test_caching"],
        ..REVIEWED
    },
    Detector {
        id: "yarn.cache",
        completion_marker: Some(".yarn-metadata.json"),
        rebuild_hint: "Equivalente oficial: yarn cache clean (apenas informativo). O Yarn baixa os pacotes de novo.",
        sources: &["https://classic.yarnpkg.com/lang/en/docs/cli/cache/", "https://github.com/yarnpkg/yarn/blob/master/src/util/user-dirs.js"],
        ..REVIEWED
    },
    Detector {
        id: "composer.cache",
        rebuild_hint: "Equivalente oficial: composer clear-cache (apenas informativo).",
        sources: &["https://getcomposer.org/doc/06-config.md#cache-dir", "https://getcomposer.org/doc/03-cli.md#clear-cache-clearcache-cc"],
        ..REVIEWED
    },
    Detector {
        id: "playwright.browsers",
        careful: true,
        completion_marker: Some("INSTALLATION_COMPLETE"),
        rebuild_hint: "Baixe de novo com npx playwright install. Equivalente oficial: npx playwright uninstall --all (apenas informativo).",
        sources: &["https://playwright.dev/docs/browsers"],
        ..REVIEWED
    },
    Detector {
        id: "firefox.cache",
        rebuild_hint: "O Firefox baixa as páginas de novo ao navegar.",
        sources: &["https://source.firefox.dev/docs/toolkit/profile/index.html", "https://source.firefox.dev/docs/networking/cache2/doc.html"],
        ..REVIEWED
    },
    Detector {
        id: "chromium.cache",
        rebuild_hint: "O navegador baixa as páginas de novo ao navegar.",
        sources: &["https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md", "https://chromium.googlesource.com/chromium/src/+/main/chrome/common/chrome_constants.h", "https://chromium.googlesource.com/chromium/src/+/main/content/browser/storage_partition_impl.cc"],
        ..REVIEWED
    },
    Detector {
        id: "maven.target",
        rebuild_hint: "Equivalente oficial: mvn clean (apenas informativo).",
        sources: &["https://maven.apache.org/plugins/maven-clean-plugin/"],
        ..REVIEWED
    },
    Detector {
        id: "gradle.build",
        rebuild_hint: "Equivalente oficial: gradle clean (apenas informativo).",
        sources: &["https://docs.gradle.org/current/userguide/base_plugin.html"],
        ..REVIEWED
    },
    Detector {
        id: "uv.cache",
        rebuild_hint: "Use o comando oficial: uv cache prune ou uv cache clean.",
        sources: &["https://docs.astral.sh/uv/concepts/cache/"],
        ..BASE
    },
    Detector {
        id: "go.mod-cache",
        rebuild_hint: "Use o comando oficial: go clean -modcache.",
        sources: &["https://pkg.go.dev/cmd/go#hdr-Remove_object_files_and_cached_files"],
        ..BASE
    },
    Detector {
        id: "pnpm.store",
        rebuild_hint: "Use o comando oficial: pnpm store prune.",
        sources: &["https://pnpm.io/cli/store", "https://pnpm.io/settings/store"],
        ..BASE
    },
    Detector {
        id: "bun.cache",
        rebuild_hint: "Use o comando oficial: bun pm cache rm.",
        sources: &["https://bun.com/docs/install/cache"],
        ..BASE
    },
    Detector {
        id: "gradle.caches",
        rebuild_hint: "O Gradle limpa entradas antigas sozinho; a retenção é configurável no Gradle.",
        sources: &["https://docs.gradle.org/current/userguide/directory_layout.html"],
        ..BASE
    },
    Detector {
        id: "maven.repository",
        rebuild_hint: "Artefatos instalados só nesta máquina não podem ser baixados de novo.",
        sources: &["https://maven.apache.org/guides/introduction/introduction-to-repositories.html"],
        ..BASE
    },
    Detector {
        id: "pre-commit.cache",
        rebuild_hint: "Use o comando oficial: pre-commit gc ou pre-commit clean.",
        sources: &["https://pre-commit.com/"],
        ..BASE
    },
    Detector {
        id: "huggingface.hub",
        rebuild_hint: "Use o comando oficial: hf cache ls para escolher e hf cache rm para apagar.",
        sources: &["https://huggingface.co/docs/huggingface_hub/guides/manage-cache"],
        ..BASE
    },
    Detector {
        id: "jetbrains.system",
        rebuild_hint: "Use Invalidate Caches na IDE; ela pergunta antes de apagar o Local History.",
        sources: &["https://www.jetbrains.com/help/idea/directories-used-by-the-ide-to-store-settings-caches-plugins-and-logs.html"],
        ..BASE
    },
];

/// Unknown ids (inventory of Git, agents, protected state) have no rule and
/// therefore no removal path.
pub fn detector(id: &str) -> Option<&'static Detector> {
    DETECTORS.iter().find(|d| d.id == id)
}
/// Rule of an id that some removal path may accept.
pub fn cleanable(id: &str) -> Option<&'static Detector> {
    detector(id).filter(|d| d.handling == Handling::Cleanup)
}
pub fn one_click(id: &str) -> bool {
    cleanable(id).is_some_and(|d| d.one_click)
}
pub fn reviewable_ids() -> impl Iterator<Item = &'static str> {
    DETECTORS.iter().filter(|d| d.reviewable).map(|d| d.id)
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Base {
    Home,
    Cache,
    Data,
}

/// A cache recognised by its documented default location, never by the name of
/// the folder alone. Only `HOME` and the XDG base folders are honoured. Caches
/// moved by a tool's own setting (`GOCACHE`, `CARGO_HOME`, `store-dir`…) are not
/// followed.
#[derive(Debug)]
pub struct Location {
    base: Base,
    /// Components below the base; `*` stands for exactly one folder.
    path: &'static str,
    pub detector: &'static str,
    pub title: &'static str,
    pub category: &'static str,
    pub reason: &'static str,
    /// Direct children that stay in place, and why.
    pub keep: &'static [&'static str],
    pub keep_reason: &'static str,
    /// Entries are unrelated files side by side: a preserved credential keeps
    /// only its own file, not the whole folder.
    pub flat: bool,
    /// Only children holding the detector's completion marker may go. Tools
    /// also keep state here (Playwright MCP browser profiles, for example).
    pub only_marked: bool,
}

const DEV: &str = "Desenvolvimento";
const AI: &str = "IA & Agentes";
const SYSTEM: &str = "Sistema";

const fn at(
    base: Base,
    path: &'static str,
    detector: &'static str,
    title: &'static str,
    category: &'static str,
    reason: &'static str,
) -> Location {
    Location {
        base,
        path,
        detector,
        title,
        category,
        reason,
        keep: &[],
        keep_reason: "",
        flat: false,
        only_marked: false,
    }
}

const BROWSER: &str =
    "Páginas e imagens guardadas pelo navegador. Feche o navegador antes de limpar; senhas, histórico e cookies ficam em outra pasta.";

pub const LOCATIONS: &[Location] = &[
    Location {
        flat: true,
        ..at(Base::Home, ".cargo/registry/cache", "cargo.registry-cache", "Crates baixadas pelo Cargo", DEV,
            "Pacotes .crate baixados do registro, na pasta padrão do Cargo. Programas instalados e credenciais do Cargo ficam em outras pastas.")
    },
    at(Base::Home, ".cargo/registry/src", "cargo.registry-src", "Código extraído das crates", DEV,
        "Código das dependências extraído pelo Cargo, na pasta padrão. Edições feitas à mão nesta pasta seriam perdidas."),
    Location {
        flat: true,
        keep: &["fuzz"],
        keep_reason: "Casos encontrados por fuzzing do Go: não são recriados por um build.",
        ..at(Base::Cache, "go-build", "go.build-cache", "Cache de build do Go", DEV,
            "Resultados de compilação e de testes do Go, na pasta padrão.")
    },
    at(Base::Cache, "yarn", "yarn.cache", "Cache do Yarn", DEV,
        "Pacotes baixados pelo Yarn clássico, na pasta padrão."),
    at(Base::Cache, "composer", "composer.cache", "Cache do Composer", DEV,
        "Pacotes PHP baixados pelo Composer, na pasta padrão."),
    Location {
        only_marked: true,
        keep_reason: "Sem a marca de instalação do Playwright: pode ser um perfil com login ou um registro interno.",
        ..at(Base::Cache, "ms-playwright", "playwright.browsers", "Navegadores do Playwright", DEV,
            "Navegadores baixados para testes. Sem eles, os testes falham até um novo download de centenas de MB.")
    },
    Location { flat: true, ..at(Base::Cache, "mozilla/firefox/*/cache2", "firefox.cache", "Cache do Firefox", SYSTEM, BROWSER) },
    Location { flat: true, ..at(Base::Cache, "google-chrome/*/Cache", "chromium.cache", "Cache do Chrome", SYSTEM, BROWSER) },
    Location { flat: true, ..at(Base::Cache, "google-chrome/*/Code Cache", "chromium.cache", "Cache do Chrome", SYSTEM, BROWSER) },
    Location { flat: true, ..at(Base::Cache, "chromium/*/Cache", "chromium.cache", "Cache do Chromium", SYSTEM, BROWSER) },
    Location { flat: true, ..at(Base::Cache, "chromium/*/Code Cache", "chromium.cache", "Cache do Chromium", SYSTEM, BROWSER) },
    at(Base::Cache, "uv", "uv.cache", "Cache do uv", DEV,
        "O uv documenta que nunca é seguro alterar este cache por fora. Só o tamanho é mostrado."),
    at(Base::Home, "go/pkg/mod", "go.mod-cache", "Módulos do Go", DEV,
        "O Go mantém estes arquivos somente leitura e tem comando próprio para apagá-los. Só o tamanho é mostrado."),
    at(Base::Data, "pnpm/store", "pnpm.store", "Store do pnpm", DEV,
        "Os projetos usam estes mesmos arquivos por hardlink; apagar aqui pode não liberar espaço. Só o tamanho é mostrado."),
    at(Base::Home, ".bun/install/cache", "bun.cache", "Cache do Bun", DEV,
        "Os projetos usam estes mesmos arquivos por hardlink; apagar aqui pode não liberar espaço. Só o tamanho é mostrado."),
    at(Base::Home, ".gradle/caches", "gradle.caches", "Caches do Gradle", DEV,
        "O Gradle controla estes caches com índices e travas próprios. Só o tamanho é mostrado."),
    at(Base::Home, ".m2/repository", "maven.repository", "Repositório local do Maven", DEV,
        "Pode conter artefatos instalados só nesta máquina e ainda não publicados. Só o tamanho é mostrado."),
    at(Base::Cache, "pre-commit", "pre-commit.cache", "Ambientes do pre-commit", DEV,
        "O pre-commit controla estes ambientes em um banco próprio. Só o tamanho é mostrado."),
    at(Base::Cache, "huggingface/hub", "huggingface.hub", "Modelos do Hugging Face", AI,
        "Modelos e datasets baixados. Um repositório pode ter saído do ar ou exigir acesso; escolha um a um com o comando oficial. Só o tamanho é mostrado."),
    at(Base::Cache, "JetBrains", "jetbrains.system", "Dados das IDEs JetBrains", DEV,
        "Esta pasta também guarda o Local History, que pode ser a única cópia de um código. Só o tamanho é mostrado."),
];

impl Location {
    pub fn inventory_only(&self) -> bool {
        cleanable(self.detector).is_none()
    }
    fn matches(&self, below_base: &Path) -> Match {
        let mut found = below_base.components();
        for expected in self.path.split('/') {
            match found.next() {
                Some(Component::Normal(name)) if expected == "*" || name == expected => {}
                _ => return Match::No,
            }
        }
        if found.next().is_none() {
            Match::Exact
        } else {
            Match::Inside
        }
    }
}
#[derive(PartialEq, Eq)]
enum Match {
    No,
    Exact,
    Inside,
}

/// The base folders of this user, resolved once per scan.
#[derive(Clone, Debug, Default)]
pub struct Bases {
    pub home: Option<PathBuf>,
    pub cache: Option<PathBuf>,
    pub data: Option<PathBuf>,
}
impl Bases {
    pub fn from_env() -> Self {
        let absolute = |name: &str| {
            std::env::var_os(name)
                .map(PathBuf::from)
                .filter(|p| p.is_absolute())
        };
        let home = absolute("HOME");
        let below = |name: &str| home.as_ref().map(|h| h.join(name));
        Self {
            cache: absolute("XDG_CACHE_HOME").or_else(|| below(".cache")),
            data: absolute("XDG_DATA_HOME").or_else(|| below(".local/share")),
            home,
        }
    }
    fn base(&self, base: Base) -> Option<&Path> {
        match base {
            Base::Home => &self.home,
            Base::Cache => &self.cache,
            Base::Data => &self.data,
        }
        .as_deref()
    }
    fn find(
        &self,
        path: &Path,
        accept: impl Fn(&Location, Match) -> bool,
    ) -> Option<&'static Location> {
        LOCATIONS.iter().find(|location| {
            self.base(location.base)
                .and_then(|base| path.strip_prefix(base).ok())
                .is_some_and(|below| accept(location, location.matches(below)))
        })
    }
    /// The known location that is exactly this folder.
    fn at(&self, path: &Path) -> Option<&'static Location> {
        self.find(path, |_, found| found == Match::Exact)
    }
    fn inside_inventory(&self, path: &Path) -> Option<&'static Location> {
        self.find(path, |location, found| {
            location.inventory_only() && found != Match::No
        })
    }
}

/// The locations of one scan. A scan never goes through links, so a cache
/// moved to another disk behind a link (`~/.cache`, `~/go`…) is met by its real
/// path. The inventory-only ones are recognised there too: missing one would
/// hand its content to the generic rules. A cleanable one is simply not offered.
pub(crate) struct KnownLocations {
    bases: Bases,
    moved: Vec<(PathBuf, &'static Location)>,
}
impl KnownLocations {
    pub fn new(bases: Bases) -> Self {
        let moved = LOCATIONS
            .iter()
            .filter(|l| l.inventory_only())
            .filter_map(|location| {
                let path = bases.base(location.base)?.join(location.path);
                let real = std::fs::canonicalize(&path).ok()?;
                (real != path).then_some((real, location))
            })
            .collect();
        Self { bases, moved }
    }
    pub fn home(&self) -> Option<&Path> {
        self.bases.home.as_deref()
    }
    /// The known location that is exactly this folder.
    pub fn at(&self, path: &Path) -> Option<&'static Location> {
        self.bases
            .at(path)
            .or_else(|| self.moved(|real| path == real))
    }
    /// The inventory-only location that is this folder or contains it: a root
    /// chosen inside one cannot make its content cleanable.
    pub fn inside_inventory(&self, path: &Path) -> Option<&'static Location> {
        self.bases
            .inside_inventory(path)
            .or_else(|| self.moved(|real| path.starts_with(real)))
    }
    fn moved(&self, accept: impl Fn(&Path) -> bool) -> Option<&'static Location> {
        self.moved
            .iter()
            .find(|(real, _)| accept(real))
            .map(|(_, location)| *location)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashSet;

    #[test]
    fn registry_is_consistent() {
        let ids: HashSet<_> = DETECTORS.iter().map(|d| d.id).collect();
        assert_eq!(ids.len(), DETECTORS.len(), "repeated id");
        for d in DETECTORS {
            assert!(!d.sources.is_empty(), "{}: no official source", d.id);
            assert!(
                d.sources.iter().all(|s| s.starts_with("https://")),
                "{}",
                d.id
            );
            if d.handling == Handling::Inventory {
                assert!(
                    !d.one_click && !d.reviewable && !d.keeps_credentials,
                    "{}: inventory with a removal flag",
                    d.id
                );
            } else {
                assert!(d.one_click || d.reviewable, "{}: unreachable", d.id);
            }
        }
        for l in LOCATIONS {
            assert!(ids.contains(l.detector), "{}", l.detector);
            assert!(!l.path.starts_with('/') && !l.path.contains(".."));
            // A location never enters the one-click batch.
            assert!(!one_click(l.detector), "{}", l.detector);
            assert_eq!(
                l.keep.is_empty() && !l.only_marked,
                l.keep_reason.is_empty()
            );
            assert!(!l.only_marked || detector(l.detector).unwrap().completion_marker.is_some());
        }
    }

    #[test]
    fn locations_match_the_documented_path_and_nothing_around_it() {
        let bases = Bases {
            home: Some("/h".into()),
            cache: Some("/h/.cache".into()),
            data: Some("/h/.local/share".into()),
        };
        let id = |p: &str| bases.at(Path::new(p)).map(|l| l.detector);
        assert_eq!(id("/h/.cargo/registry/cache"), Some("cargo.registry-cache"));
        assert_eq!(
            id("/h/.cache/google-chrome/Default/Code Cache"),
            Some("chromium.cache")
        );
        for other in [
            "/h/.cargo",
            "/h/.cargo/registry",
            "/h/.cargo/bin",
            "/h/work/go-build",
            "/h/work/.cargo/registry/cache",
            "/h/.cache/google-chrome",
            "/h/.cache/google-chrome/Default",
            "/h/.cache/mozilla/firefox/cache2",
            "/h/.cache/huggingface",
            "/h/.cache/go-build/00",
            "/other/.cache/uv",
        ] {
            assert_eq!(id(other), None, "{other}");
        }
        let inside = |p: &str| bases.inside_inventory(Path::new(p)).map(|l| l.detector);
        assert_eq!(inside("/h/.cache/uv/simple"), Some("uv.cache"));
        assert_eq!(inside("/h/.cache/go-build/00"), None);
        assert_eq!(
            Bases::default()
                .at(Path::new("/h/.cache/uv"))
                .map(|l| l.detector),
            None
        );
    }
}
