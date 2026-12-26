# Prontidão para release

Estado em 26/12/2026. Esta matriz não certifica segurança nem substitui revisão independente. `PASS` vale só para o escopo descrito.

**A 0.1.17 sai sem revisão humana da exclusão, como a 0.1.16.** Ela só atualiza dependências, mas `sha2` e `getrandom` participam da exclusão. O mantenedor pediu a publicação em 26/12/2026 com esse gate aberto; ver o [snapshot 0.1.17](#snapshot-0117--26122026).

**A 0.1.16 saiu sem revisão humana da exclusão, por decisão do mantenedor.** Ela remove tipos de cache que a 0.1.15 não removia. Em 26/12/2026 o mantenedor pediu que a própria IA que escreveu as mudanças revisasse o código e publicasse. Essa revisão não é humana nem independente, e o gate da exclusão continua aberto. O que foi encontrado está no [snapshot 0.1.16](#snapshot-0116--26122026).

## Gates

| Gate | Estado | Evidência ou próximo passo |
| --- | --- | --- |
| Builds e testes locais | PASS | Ver o [checklist](implementation-checklist.md), incremento de 25/12/2026. Mutações só em fixtures temporárias |
| Jornada nativa WebKitGTK/IPC | PASS em Xvfb | `native-automatic-e2e.py` no Fedora 45, WebKitGTK 2.54.5. Rodar isolada: sob carga, a conexão com o driver às vezes cai (ver checklist). Não valida GPU nem sessão real |
| CI remoto | PASS na 0.1.17 | Checks do [pull request 25](https://github.com/caiolombello/inodune/pull/25) e do [`main`](https://github.com/caiolombello/inodune/actions/runs/51964771128) passaram antes da tag |
| Distribuições | PASS limitado | Arquivos finais da 0.1.17 instalados e abertos em Ubuntu 24.04 e Fedora 44, em Xvfb, antes de a release sair do rascunho |
| Instalar, atualizar e remover sem root | PASS local e no CI | `test-user-lifecycle.py`, em prefixos temporários |
| **Segurança da exclusão** | **ABERTO** | Falta a revisão humana independente de política, plano, captura, journal e recuperação. Os detectores do [ADR 0004](adr/0004-detector-registry.md) aumentaram o que precisa ser revisado. A 0.1.16 teve só revisão por IA, e o mantenedor aceitou o risco |
| Wayland, GNOME e KDE reais | ABERTO | Jornada interativa com o pacote final |
| Leitor de tela e zoom de 200% | ABERTO | Axe e teclado passam; falta uma sessão real |
| Usabilidade | ABERTO | 3 pessoas desenvolvedoras e 2 não técnicas, conforme o plano |
| 60 fps em hardware representativo | ABERTO | Medir fora do Xvfb |
| Assinatura | ABERTO | Definir a identidade de publicação e assinar DEB, RPM e tarball |
| Dependências | ABERTO para decisão | Zero vulnerabilidades e três avisos na [reauditoria](evidence/f4/dependency-audit.md). `glib`: ver abaixo |
| Utilidade em homes reais | ABERTO | Em uma home sintética de 477 MiB, 227 MiB têm ação (eram 115 MiB). Não representa máquinas reais |
| Suporte e retirada de versão | ABERTO | Canal para falhas de segurança e procedimento para retirar uma versão |

## Limitações conhecidas

- **Limpeza lenta com muitos arquivos.** Cerca de 23 arquivos por segundo em build de debug sobre btrfs, por causa das sete sincronizações por arquivo. Mudar isso altera a garantia após queda e pede ADR e revisão humana.
- **Reserva órfã na Lixeira.** Se mover um link simbólico para a Lixeira falhar, o `.trashinfo` já criado pode ficar sem o arquivo correspondente. Nada é perdido; já era assim antes da 0.1.16.
- **Histórico finito.** Com 200 arquivos ou 128 MiB, novas limpezas são recusadas até a pessoa mover relatórios. Falta decidir a retenção.

## Cadeia GTK/glib

Consulta de 01/11/2026; o lockfile continua em `glib 0.18.5`. Naquele snapshot, `cargo tree --locked -p inodune-desktop -i glib --target x86_64-unknown-linux-gnu` mostrou `tauri 2.12.5 → gtk 0.18.2 / webkit2gtk 2.0.2 → glib 0.18.5`. A mesma cadeia deve ser consultada para cada release, porque uma atualização do lockfile altera o escopo.

A advisory descreve unsoundness na implementação de `Iterator`/`DoubleEndedIterator` de `VariantStrIter` e lista `glib >=0.20.0` como patched. O GTK 3 usado nesta cadeia depende da linha `glib ^0.18`; não é seguro forçar outro pacote `glib` ou famílias duplicadas só para remover um alerta. A investigação de 01/11 confirmou que a tentativa PR #2009 está fechada com `merged: false`, issue #2010 foi fechada em 31/07, e o índice crates.io ainda lista somente `glib 0.18.0`–`0.18.5`. Portanto, a antiga hipótese de um backport 0.18.6 disponível não está confirmada. Isso não demonstra alcance da função na aplicação; também não demonstra que o risco inexiste. O finding segue aberto para revisão humana e nova consulta imediatamente antes de release.

Comandos de verificação local que não escaneiam dados do usuário:

```sh
cargo tree --locked -p inodune-desktop -i glib --target x86_64-unknown-linux-gnu
cargo audit
npm audit --omit=dev
```

Use a versão instalada/atualizada da database de auditoria e registre seu identificador/data. Não converta resultados locais em resultados do CI hospedado nem em aprovação de risco.

## Condições para declarar um release público

Um release público do limpador só deve ser preparado quando todos os gates `ABERTO` acima tiverem evidência revisável ou uma decisão humana explícita de escopo/risco registrada. O pacote candidato precisa corresponder ao commit e aos inputs revisados, e passar a verificação pós-assinatura em instalação limpa. A aprovação de release, assinatura/publicação e testes com participantes são etapas separadas; esta matriz não as executa.

Permanece obrigatório manter `Protection Ledger`, explicabilidade por item, estimativas separadas de mudança real do filesystem, relatório de falhas/pulados, consentimento por ação destrutiva, movimento reduzido e som desligável. Nenhuma animação ou sinal sonoro pode antecipar uma resposta do backend nem declarar sucesso sem medição.


## Snapshot 0.1.14 — 03/11/2026, versão trocada em 04/11/2026

Quatro commits sobre `chore(release): 0.1.13` (modelo, interface, harness nativo e docs), mais `chore(release): 0.1.14`. Os testes abaixo rodaram na árvore de trabalho antes dos commits; o diff commitado foi conferido byte a byte contra ela. O backend Rust e o protocolo de limpeza não mudaram.

| Gate | Estado neste snapshot |
| --- | --- |
| Builds e testes locais | PASS no escopo: Rust (fmt, clippy, 246 testes distintos + 12 do desktop), frontend (typecheck, lint, format, 50 unitários, build), E2E 45 Chromium e 43 WebKit, scripts Python e ciclo de instalação em prefixo temporário. |
| Jornada nativa WebKitGTK/IPC | PASS em Xvfb, binário standalone `fixture-tests,custom-protocol`, só fixtures temporárias (`native-automatic-e2e.py`). Xvfb e software rendering não validam GPU, Wayland nem sessão real. |
| Revisão independente | Três rodadas de revisão por agentes (GPT-6.1 Terra no visual, GPT-6.1 Sol no código e na segurança), até convergir sem achado médio ou alto. O Sol conferiu as invariantes do fluxo de limpeza contra o HEAD (plano, consentimento, confirmação nativa, protegidos, guardas, ordem dos efeitos) e não encontrou regressão. **Isso não substitui a revisão humana exigida acima.** |
| Acessibilidade | Axe na linha de base; correções de contraste, nomes, cabeçalhos e landmarks; foco nunca atrás da barra fixa (teste E2E). Leitor de tela real e zoom de 200% em sessão interativa continuam ABERTOS. |
| CI remoto | PASS no `main` depois de três correções no `ci.yml`: GLib para o job `rust` (o `inodune-apps` usa `gio`/`glib`), `clippy` no `desktop-build` e um perfil AppArmor que deixa o `bwrap` criar namespaces no Ubuntu 24.04. Os três jobs passaram: `frontend` com E2E, `rust` com 247 testes, 0 falhas e 3 ignorados, incluindo os do sandbox do Git, e `desktop-build`. Na tag `v0.1.14`, antes das correções, só o `frontend` tinha passado. |
| Assinatura, participantes, Wayland/GNOME/KDE, revisão humana | ABERTOS, sem mudança. |

Versão 0.1.14 nos metadados (Cargo, npm, Tauri, changelog Debian e man pages). Publicada no GitHub em 04/11/2026, com a tag `v0.1.14` e uma release que traz DEB, RPM, tarball, SPDX e `SHA256SUMS`, gerados sem assinatura pelo workflow `linux-packages.yml` a partir da tag. Depois da troca de versão rodaram de novo: lockfile do Cargo (`--locked`), typecheck, lint, format, 50 unitários, build do frontend e os 7 testes de metadados de pacote; `cargo test` e os E2E não foram repetidos, porque o código não mudou.

## Snapshot 0.1.15 — 26/12/2026

Correção de segurança a partir do `main`. Mudaram só versões no `Cargo.lock` (`serde_json`, `url`, `cookie` e as que eles puxam), um teste de regressão e a versão do app. Nenhuma linha da análise, da interface ou da exclusão mudou.

| Gate | Estado neste snapshot |
| --- | --- |
| Falha corrigida | O teste `hostile_json` encerra o processo com SIGABRT no `serde_json` 1.0.154 e passa no 1.0.157 (RUSTSEC-2026-0650). |
| Testes locais | PASS: fmt, clippy, 260 testes Rust com os do desktop (3 ignorados), typecheck, lint, format, 50 unitários, build do frontend, 90 E2E em Chromium e WebKit, metadados de pacote e ciclo de instalação em prefixo temporário. |
| Dependências do app | `cargo audit` com a base de 24/12/2026: 0 vulnerabilidades e 3 avisos (`chrono` e `proc-macro-error` sem manutenção, `glib` 0.18.5 unsound). `npm audit --omit=dev`: 0. As ferramentas de desenvolvimento ainda têm avisos no npm, que não vão no pacote. |
| Assinatura, participantes, Wayland/GNOME/KDE, leitor de tela, revisão humana da exclusão | ABERTOS, sem mudança. A publicação sem esses gates foi decidida pelo mantenedor, porque a correção não altera a exclusão. |

## Snapshot 0.1.17 — 26/12/2026

Só dependências, as listadas na [auditoria](evidence/f4/dependency-audit.md), e a versão do app. Nenhuma linha da análise, da interface ou da exclusão mudou desde a 0.1.16.

| Gate | Estado neste snapshot |
| --- | --- |
| Testes locais | PASS com as dependências novas, antes da troca de versão: fmt, clippy, 273 testes Rust e 13 do desktop (3 ignorados), typecheck, lint, format, 61 testes de unidade, build do frontend, 98 E2E em Chromium e WebKit, ciclo de instalação do usuário e jornada nativa em Xvfb, só com fixtures temporárias. |
| Dependências do app | Consulta repetida em 26/12/2026 para esta versão. `cargo audit` com a base de 24/12: 0 vulnerabilidades e os mesmos 3 avisos (`chrono`, `proc-macro-error` e `glib` 0.18.5). `npm audit`: 0, incluindo desenvolvimento. O crates.io ainda não tem `glib` 0.18.6, e a cadeia continua `tauri 2.12.5 → gtk 0.18.2 → glib 0.18.5`. |
| CI remoto | PASS no commit da tag, em [`main`](https://github.com/caiolombello/inodune/actions/runs/51964771128). Antes disso, uma das duas execuções do `frontend` no pull request 25 [falhou](https://github.com/caiolombello/inodune/actions/runs/51962854925): no WebKit, o teste de contraste media o painel no meio da animação de entrada. O teste passou a esperar a animação terminar; o app não mudou. |
| Distribuições | PASS limitado. O `.deb` e o `.rpm` finais, gerados a partir da tag ([run 51965357627](https://github.com/caiolombello/inodune/actions/runs/51965357627)), instalaram e abriram a janela em contêineres Ubuntu 24.04 e Fedora 44, em Xvfb e sem rede, antes de a release sair do rascunho. O teste não faz análise nem limpeza. O `.tar.gz` foi instalado e removido em um prefixo temporário no Fedora 45. |
| Revisão humana da exclusão, participantes, Wayland/GNOME/KDE, leitor de tela e zoom de 200%, assinatura | ABERTOS, sem mudança. |

## Snapshot 0.1.16 — 26/12/2026

Registro único de detectores, novos caches com revisão item a item, correções na Lixeira e nas limpezas grandes, interface em inglês completa. Lista no [CHANGELOG](../CHANGELOG.md).

Revisão do código de exclusão, feita pela IA que o escreveu, comparando com o commit da 0.1.15 na linha de desenvolvimento:

| Achado | Situação |
| --- | --- |
| O marcador de conclusão mudava depois da análise e ficava, mas o resto da crate era apagado. O Cargo continuaria confiando em uma entrada quebrada | Reproduzido em teste e corrigido: a entrada inteira fica |
| Um cache só de inventário (uv, Go, pnpm…) perdia a proteção quando `~/.cache` ou `~/go` era um link e a análise chegava pelo caminho real | Reproduzido em teste e corrigido |
| Em um cache removível aberto por um link ou por dentro, `node_modules` de uma entrada do Yarn era oferecido como se fosse de um projeto | Reproduzido em teste e corrigido: o cache só é listado |
| Uma falha ao ler o que a regra manda manter contava como "nada a manter" | Corrigido por leitura do código. **Sem teste próprio:** a falha é passageira e difícil de reproduzir |

Hipóteses descartadas depois de conferir o código: arquivo novo surgindo entre duas listagens (a identidade da pasta muda e o item fica protegido), `XDG_CACHE_HOME` incomum, remoção de pastas vazias sobre caminhos mantidos e leitura do journal compacto pelo histórico.

| Gate | Estado neste snapshot |
| --- | --- |
| Testes locais | PASS: fmt, clippy, 273 testes Rust e 13 do desktop (3 ignorados), typecheck, lint, format, 61 testes de unidade, build do frontend, 98 E2E (49 em Chromium e 49 em WebKit), 7 testes de metadados de pacote e ciclo de instalação do usuário. Um E2E era intermitente em WebKit: media o contraste durante a transição de 100 ms do botão. O teste passou a esperar a transição e passou em 60 repetições |
| Jornada nativa WebKitGTK/IPC | PASS em Xvfb, só com fixtures temporárias. Não valida GPU nem uma sessão gráfica real |
| Dependências do app | `cargo audit` com a base baixada em 26/12/2026 (último registro de 24/12): 0 vulnerabilidades e 3 avisos (`chrono` e `proc-macro-error` sem manutenção, `glib` 0.18.5 unsound). `npm audit`: 0, incluindo desenvolvimento. A cadeia do `glib` não mudou. |
| Revisão humana da exclusão, participantes, Wayland/GNOME/KDE, leitor de tela e zoom de 200%, assinatura | ABERTOS. O mantenedor autorizou a publicação sabendo que a revisão da exclusão não foi humana. |
