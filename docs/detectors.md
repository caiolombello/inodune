# Detectores

Referência do que o Inodune reconhece hoje. A fonte de verdade é o registro em [`detectors.rs`](../crates/inodune-core/src/detectors.rs); a decisão está no [ADR 0004](adr/0004-detector-registry.md). Um detector só propõe: o scan ainda decide item a item, e qualquer incerteza vira **Protegido**.

## Como ler

- **Um clique:** pode entrar no lote seguro, e só quando o item é de baixo risco.
- **Revisar:** começa desmarcado; a pessoa escolhe item a item.
- **Só inventário:** mostra tamanho, motivo e comando oficial. Não há caminho de remoção.

## Um clique

| Detector | Reconhecimento | Fonte |
| --- | --- | --- |
| `thumbnails` | `XDG_CACHE_HOME/thumbnails`, tamanhos conhecidos, nome em hash e PNG com assinatura válida | [Thumbnail spec](https://specifications.freedesktop.org/thumbnail/latest/directory.html) |
| `python.pycache` | `__pycache__` ao lado do `.py`, layout CPython 3.11–3.15 | [Python](https://docs.python.org/3/tutorial/modules.html#compiled-python-files), [PEP 3147](https://peps.python.org/pep-3147/) |
| `trash.entry` | Entrada da Lixeira com `.trashinfo`, pasta ou arquivo solto. Só sai com exclusão permanente | [Trash spec](https://specifications.freedesktop.org/trash-spec/latest/) |
| `cargo.fingerprint-json`, `terraform.provider-package` | Regras próprias, em [f3-detector-policy.md](f3-detector-policy.md) | idem |

## Revisar

| Detector | Local ou prova | Custo de refazer | Fonte |
| --- | --- | --- | --- |
| `rust.target` | `target` ao lado de `Cargo.toml` | recompilar | [cargo clean](https://doc.rust-lang.org/cargo/commands/cargo-clean.html) |
| `maven.target` | `target` ao lado de `pom.xml` | recompilar | [clean plugin](https://maven.apache.org/plugins/maven-clean-plugin/) |
| `gradle.build` | `build` ao lado do script Gradle | recompilar | [base plugin](https://docs.gradle.org/current/userguide/base_plugin.html) |
| `next.cache` | `.next/cache` | recompilar | [Next.js](https://nextjs.org/docs/app/guides/ci-build-caching) |
| `node.modules` | `node_modules` de projeto. Cuidado extra | reinstalar | [npm folders](https://docs.npmjs.com/cli/configuring-npm/folders) |
| `python.mypy-cache`, `python.ruff-cache` | `.mypy_cache`, `.ruff_cache` | reanalisar | [mypy](https://mypy.readthedocs.io/en/stable/command_line.html#incremental-mode), [Ruff](https://docs.astral.sh/ruff/settings/#cache-dir) |
| `python.pytest-nodeids` | Só o índice `nodeids`; ver [f3-detector-policy.md](f3-detector-policy.md) | rodar a suíte | [pytest](https://docs.pytest.org/en/stable/how-to/cache.html) |
| `python.pip-cache` | `~/.cache/pip` | baixar | [pip](https://pip.pypa.io/en/stable/topics/caching/) |
| `npm.cache` | `_cacache` | baixar | [npm cache](https://docs.npmjs.com/cli/commands/npm-cache) |
| `cargo.registry-cache` | `~/.cargo/registry/cache` | baixar; sem rede o build falha | [Cargo home](https://doc.rust-lang.org/cargo/guide/cargo-home.html) |
| `cargo.registry-src` | `~/.cargo/registry/src`; `.cargo-ok` sai primeiro | extrair de novo | [Cargo home](https://doc.rust-lang.org/cargo/guide/cargo-home.html) |
| `go.build-cache` | `~/.cache/go-build`; a pasta `fuzz` fica | recompilar | [go clean](https://pkg.go.dev/cmd/go#hdr-Build_and_test_caching) |
| `yarn.cache` | `~/.cache/yarn` (Yarn clássico); `.yarn-metadata.json` sai primeiro | baixar | [yarn cache](https://classic.yarnpkg.com/lang/en/docs/cli/cache/), [código](https://github.com/yarnpkg/yarn/blob/master/src/util/user-dirs.js) |
| `composer.cache` | `~/.cache/composer` | baixar | [cache-dir](https://getcomposer.org/doc/06-config.md#cache-dir) |
| `playwright.browsers` | `~/.cache/ms-playwright`, só pastas com `INSTALLATION_COMPLETE`. Cuidado extra | baixar centenas de MB | [browsers](https://playwright.dev/docs/browsers) |
| `firefox.cache` | `~/.cache/mozilla/firefox/*/cache2` | baixar ao navegar | [perfis](https://source.firefox.dev/docs/toolkit/profile/index.html), [cache2](https://source.firefox.dev/docs/networking/cache2/doc.html) |
| `chromium.cache` | `Cache` e `Code Cache` de cada perfil do Chrome e do Chromium em `~/.cache` | baixar ao navegar | [user data dir](https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md), [constantes](https://chromium.googlesource.com/chromium/src/+/main/chrome/common/chrome_constants.h), [Code Cache](https://chromium.googlesource.com/chromium/src/+/main/content/browser/storage_partition_impl.cc) |

Os caminhos com `~/.cache` seguem `XDG_CACHE_HOME` quando definido. Em caches com revisão, uma credencial encontrada fica no lugar; symlink, outro dono, permissão insegura, hardlink para fora e namespaces de Git ou de agentes impedem a ação. Os caches de ferramenta com local padrão só são oferecidos a partir desse local: abertos por dentro ou por um link, aparecem só com o tamanho.

## Só inventário

| Detector | Por que não há remoção | Caminho oficial |
| --- | --- | --- |
| `uv.cache` | O uv diz que [nunca é seguro](https://docs.astral.sh/uv/concepts/cache/) alterar o cache por fora | `uv cache prune` ou `clean` |
| `go.mod-cache` | Arquivos somente leitura, com [comando próprio](https://pkg.go.dev/cmd/go#hdr-Remove_object_files_and_cached_files) | `go clean -modcache` |
| `pnpm.store` | [Hardlinks](https://pnpm.io/settings/store) com os projetos; apagar pode não liberar espaço | [`pnpm store prune`](https://pnpm.io/cli/store) |
| `bun.cache` | [Hardlinks](https://bun.com/docs/install/cache) com os projetos | `bun pm cache rm` |
| `gradle.caches` | Índices e travas próprios; [limpeza automática](https://docs.gradle.org/current/userguide/directory_layout.html) | configuração do Gradle |
| `maven.repository` | Pode ter artefatos [ainda não publicados](https://maven.apache.org/guides/introduction/introduction-to-repositories.html) | — |
| `pre-commit.cache` | Banco próprio de [ambientes](https://pre-commit.com/) | `pre-commit gc` ou `clean` |
| `huggingface.hub` | Um modelo pode ter saído do ar ou [exigir acesso](https://huggingface.co/docs/huggingface_hub/guides/manage-cache) | `hf cache ls`, `hf cache rm` |
| `jetbrains.system` | Guarda também o [Local History](https://www.jetbrains.com/help/idea/directories-used-by-the-ide-to-store-settings-caches-plugins-and-logs.html) | Invalidate Caches na IDE |

Também só aparecem como inventário protegido: worktrees Git ([git-worktree](https://git-scm.com/docs/git-worktree)), módulos e estado do Terraform, demais dados do pytest e pastas de agentes de IA (`.codex`, `.claude`, OpenCode), das quais só se lê tamanho e metadados.

## O que não é coberto

- Caches de Electron, node-gyp, Flatpak, Mesa e fontconfig; `.tox`; Yarn Berry; `~/.cargo/git`.
- Pastas genéricas `dist/` e `build/` sem um projeto reconhecido ao lado.
- Caches movidos por configuração da própria ferramenta.
- Limpeza de caches de ferramenta quando `~/.cache`, `~/.cargo` ou semelhante é um link: só o tamanho aparece.
- Projetos pnpm têm hardlinks para fora da pasta, então aparecem com cobertura parcial.

## Validação de formato Python

Magic numbers verificados no código oficial do [CPython](https://github.com/python/cpython): 3.11 (3495), 3.12 (3531) e 3.13 (3571) em `Lib/importlib/_bootstrap_external.py`; 3.14 (3627) e 3.15 (3666) em `Include/internal/pycore_magic_number.h`. O reconhecimento cobre as tags normal, opt-1 e opt-2 ([PEP 488](https://peps.python.org/pep-0488/), [PEP 552](https://peps.python.org/pep-0552/)). Lê até 33 bytes por arquivo; versão desconhecida ou arquivo truncado fica protegido.

## Travessia

Linux 5.6+ com [`openat2`](https://man7.org/linux/man-pages/man2/openat2.2.html), sem fallback inseguro. A raiz fica retida por descritor; os acessos relativos usam BENEATH, NO_SYMLINKS, NO_MAGICLINKS e NO_XDEV. O dono precisa ser o usuário atual. `/`, raízes de sistema e escopos sobrepostos são recusados. Há uma exceção, só para reconhecer e proteger: no início do scan, o caminho real de cada local do registro é resolvido seguindo links. Nada é lido nem removido por esse caminho.

Limites: 1 milhão de entradas, 50 mil candidatos, profundidade 128 (padrão 64), 2 mil diagnósticos (padrão mil), 65.536 nomes por diretório e 100 mil arquivos por item. Ao exceder, o scan para, preserva e declara cobertura incompleta. O progresso é contagem real, sem porcentagem. A CLI sai com 3 em cobertura parcial e 2 em erro.

Nenhuma sequência stat→unlink é atômica no Linux. As defesas e a janela residual estão em [cleanup-protocol.md](cleanup-protocol.md).
