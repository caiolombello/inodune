<p align="left"><img src="assets/brand/inodune-logo.svg" width="240" alt="Inodune" /></p>

Liberte espaço. Preserve o essencial.

O Inodune encontra caches e artefatos recriáveis no Linux, explica cada um e só remove o que você confirmar. Funciona localmente, sem conta, telemetria ou root. É open source (MIT), feito com Rust, Tauri 2 e Svelte.

![Visão geral com dados sintéticos: uso do disco e candidatos por área](docs/evidence/overview-synthetic.png)

> **Antes de usar:** o código que apaga arquivos ainda não passou por uma revisão humana independente de segurança, e os pacotes não são assinados. Na dúvida, use a Lixeira em vez da exclusão permanente. O que falta está em [prontidão para release](docs/release-readiness.md).

## Instalar

Os pacotes x86_64 (DEB, RPM e tarball) estão em [Releases](https://github.com/caiolombello/inodune/releases), com `SHA256SUMS`. O checksum detecta download corrompido, mas não prova a origem.

```sh
sudo apt install ./Inodune_0.1.16_amd64.deb        # Debian/Ubuntu
sudo dnf install ./Inodune-0.1.16-1.x86_64.rpm     # Fedora
```

A instalação sem root usa o tarball e o `install-user.py`. Requisitos, remoção e recuperação estão em [pacotes Linux](docs/packaging-linux.md).

## Como funciona

1. **Analisar computador:** encontra a sua home e os volumes locais montados. A análise é somente leitura.
2. **Revisar:** cada item mostra tamanho, risco, motivo e o que custa refazer.
3. **Preparar o plano:** o backend confere tudo de novo. O plano vale 120 segundos e uma única execução.
4. **Confirmar no sistema:** Lixeira é o padrão. A exclusão permanente é uma escolha explícita.
5. **Ler o relatório:** resultado por arquivo, inclusive o que foi pulado. O histórico fica em `~/.local/state/inodune/reports`.

| Risco | O que acontece |
| --- | --- |
| Baixo risco | Pode entrar no lote seguro: miniaturas, `__pycache__` e outros formatos validados |
| Revisar | Começa desmarcado: `node_modules`, `target`, caches de pip, npm, Cargo, Go, navegadores e outros |
| Protegido | Sem ação: Git, estado do Terraform, sessões de agentes de IA, credenciais e tudo o que for incerto |

A lista completa, com a fonte oficial de cada regra e o que não é coberto, está em [detectores](docs/detectors.md).

Alguns limites práticos:

- Itens na Lixeira continuam ocupando espaço até ela ser esvaziada. O que já está na Lixeira só sai com exclusão permanente.
- O app não atribui a si o espaço liberado: mostra os bytes processados e a variação medida no disco, separados.
- Áreas sem permissão, de rede ou de outros usuários ficam de fora e aparecem como cobertura parcial.
- A exclusão permanente grava cada passo em disco antes do próximo, então milhares de arquivos pequenos demoram.

## Linha de comando

```sh
inodune-cli scan --auto --json                                # somente leitura
inodune-cli clean --root /pasta/aprovada --dry-run --json     # mostra o plano
inodune-cli clean --root /pasta/aprovada --apply              # pede confirmação digitada
```

`clean` é dry-run por padrão. `--apply` exige digitar `TRASH N` ou `DELETE N` em um terminal, e `--permanent` precisa ser pedido. Itens "Revisar" entram um tipo por vez, com `--review <detector>`. O código de saída 2 é erro ou recusa; 3 é resultado parcial.

## Desenvolver

Requer Node 22.13 ou 24 em diante (o CI usa 24.18.0), Rust 1.93.0 (fixado em `rust-toolchain.toml`) e as [bibliotecas nativas do Tauri](https://v2.tauri.app/start/prerequisites/).

```sh
# Ubuntu/Debian
sudo apt-get install build-essential pkg-config libwebkit2gtk-4.1-dev libgtk-3-dev \
  libssl-dev libxdo-dev libayatana-appindicator3-dev librsvg2-dev libdbus-1-dev
# Fedora
sudo dnf install gcc gcc-c++ make pkgconf-pkg-config webkit2gtk4.1-devel gtk3-devel \
  openssl-devel libxdo-devel libappindicator-gtk3-devel librsvg2-devel dbus-devel
```

```sh
npm ci
npm run dev        # interface no navegador, com dados de demonstração: http://127.0.0.1:1420
npm run desktop    # app nativo
```

```text
crates/inodune-core    análise somente leitura, detectores e política de risco
crates/inodune-clean   planos, executor, journal e histórico
crates/inodune-apps    inventário e desinstalação de programas
crates/inodune-cli     linha de comando
apps/desktop           interface Svelte e shell Tauri
```

### Verificar

```sh
cargo fmt --all --check
cargo clippy --locked --all-targets -- -D warnings
cargo test --locked
cargo clippy --locked -p inodune-desktop --all-targets --features fixture-tests -- -D warnings
cargo test --locked -p inodune-desktop --features fixture-tests
npm run typecheck && npm run lint && npm run format:check && npm test && npm run build
npx playwright install chromium webkit
npm run test:e2e
```

`cargo test` sem `-p` não inclui o desktop. Os E2E usam a porta 1420 e gravam em `test-results/evidence`; `INODUNE_EVIDENCE=1` regenera `docs/evidence` de propósito.

A jornada nativa abre o app real em Xvfb e limpa somente fixtures temporárias que ele mesmo cria:

```sh
npm run build
cargo build --locked -p inodune-desktop --features fixture-tests,custom-protocol
INODUNE_NATIVE_STANDALONE=1 INODUNE_EVIDENCE_DIR=/tmp/inodune-evidence python3 scripts/native-automatic-e2e.py
```

Ela precisa de `tauri-driver` e de um `WebKitWebDriver` da mesma versão da distribuição, em `.tools/`. Depois de atualizar o sistema, atualize também o driver.

**Regras para testes:** nunca use dados reais, só diretórios temporários criados pelo teste. A feature `fixture-tests` não compila em release.

## Documentação

- **Segurança:** [política de risco](docs/risk-policy.md), [protocolo de limpeza](docs/cleanup-protocol.md), [ameaças](docs/threat-model.md)
- **Projeto:** [arquitetura](docs/architecture.md), [decisões](docs/adr/), [checklist](docs/implementation-checklist.md), [mudanças](CHANGELOG.md)
- **Experiência:** [jornadas](docs/ux-personas-and-journeys.md), [design system](docs/design-system.md), [motion](docs/motion-spec.md), [inovações](docs/innovation-backlog.md)
- **Origem:** `INODUNE_PLAN.md`, `INODUNE_BRAND.md` e `UX_MOTION_INNOVATION.md` seguem normativos.

Inter 4.1 é distribuída com o app sob a licença SIL OFL; ícones Lucide, sob ISC.
