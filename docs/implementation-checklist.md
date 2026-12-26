# Checklist de implementação

Fases 0–4 implementadas conservadoramente; código e builds locais verificados, com gates de release e validação externa abertos — 01/11/2026. Os documentos normativos originais são preservados.

## Fase 0

- [x] Workspace Rust, shell Tauri 2 sem invoke/plugins, Svelte/TS, lockfiles e CI básico configurado (CI remoto não executado).
- [x] Contratos de detector/candidato/escopo/plano/risco/resultado/evento.
- [x] Corpus sintético compartilhado, testes sem HOME real.
- [x] Arquitetura, ameaças, política de risco e ADR revisáveis.
- [x] Personas, wireframes, design system, motion e backlog P0 definidos.
- [x] Protótipo onboarding → scan de demonstração → revisão → impacto → confirmação → execução simulada → relatório.
- [x] Explainability, Project Lens, Ledger e Simulator com dados sintéticos.
- [x] Claro/escuro, janela estreita, teclado, erro/vazio/cancelamento/reduced motion verificados.
- [x] cargo fmt/clippy/test dos default-members; frontend typecheck/lint/format/test/build; 7 E2E Chromium, axe e screenshots.
- [x] Build Tauri nativo e smoke visual WebKitGTK: [evidência](evidence/native/acceptance.md).
- [x] E2E Playwright WebKit: 24 testes funcionais na 0.1.2 com bibliotecas locais e MiniBrowser direto; ver evidence/launch/webkit-environment.md. Não confundir com o smoke nativo.
- [x] Abre em Fedora 44 via WebKitGTK em X11/Xvfb isolado; dependências instaladas com autorização expressa posterior. Standalone/pacotes verificados na F4; Wayland interativo pendente.

## Fases seguintes

- [x] F1: scanner read-only de roots aprovadas, fontes oficiais, GUI/CLI compartilhados, contagens/cancelamento/pausa, bytes/deduplicação/limites, testes adversariais e native E2E em fixtures. Git permanece marcador protegido até F3. Ver [evidência](evidence/f1/acceptance.md).
- [x] F2: executor de folhas baixo risco por dirfd/captura privada, planos efêmeros de uso único, confirmação nativa, Lixeira/permanente, journal/histórico privado, variação observada sem atribuição, relatórios parciais e testes adversariais/CLI PTY/WebKitGTK em temporários. [Evidência e limites](evidence/f2/acceptance.md).
- [x] F3: Git em sandbox read-only, providers h1 e JSON Cargo conhecidos com revisão individual, witnesses e cobertura particionada. Estado preservado e 73 testes; [evidência/limites](evidence/f3/acceptance.md).
- [ ] Opcional: remover/prune Git, módulos e formatos opacos permanecem indisponíveis enquanto atividade/publicação/integridade não puderem ser comprovadas; não reduzir a política de proteção para habilitar botões.

## Fase 4

- [x] PT-BR/EN-US e formatos locais, sem alterar paths/IDs/nomes de projeto; preferências de tema/motion/idioma persistidas.
- [x] Histórico persistido privado/versionado, erro por registro, outcomes paginados e exportação local sem substituir arquivos.
- [x] Escopos protegidos explícitos, revogação e exclusões literais antes da leitura; invalidação de snapshots/planos em GUI/CLI.
- [x] Limites de manifesto/journal/histórico e marcadores locais de panic sem payload ou uploads.
- [x] Benchmarks scanner e UI 100/1.000/10.000 com versões, hashes, reflow e teclado; cache somente de apresentação, filesystem sempre relido.
- [x] Release standalone, DEB/RPM/portable com GUI+CLI/launcher, instalador sem root, SPDX/checksums locais e workflow de artefatos sem publicar.
- [x] fmt/clippy e 84 testes Rust; 2 mounts privados; typecheck/lint/format, 9 unitários frontend, build e 17 E2E Chromium. Native WebKitGTK/IPC e produção sem Vite também verificados. [Evidência F4](evidence/f4/acceptance.md).
- [x] Falhas encontradas e avisos de dependências registrados; nenhuma supressão transformada em correção.
- [x] Instalação limpa e GUI renderizada em Ubuntu 24.04.5/Fedora 44 isolados, sem rede, UID 1000 e XDG vazio. [Matriz e hashes](evidence/f4/platforms.md); escopo Xvfb/software rendering.
- [ ] Sessão interativa Wayland/KDE, leitor de tela real e zoom 200%; Debian 12 GUI instalada também não exercitada. Não herdar PASS de outro sistema/harness.
- [ ] 60 fps em hardware representativo e usabilidade com participantes; pendência documentada explicitamente conforme o plano.
- [ ] Assinatura e revisão humana pré-release. O CI remoto e a publicação sem assinatura aconteceram na 0.1.14.

## Gates pendentes

> Registro da época. O estado atual está em [prontidão para release](release-readiness.md).

Usabilidade com 3 desenvolvedores e 2 pessoas não técnicas: não executada; sem participantes. Segurança real de deleção não certificada. Nenhum release/publicação/PR autorizado por este incremento. Não executar testes sobre dados reais. Não promover validações indisponíveis a aprovadas nem chamar este build local de release certificado.

Evidências e comandos exatos: [Fase 0](evidence/phase0.md). Na F0 não houve deleção; na F2 operações reais foram executadas exclusivamente sobre fixtures temporárias criadas pelo teste. Nenhuma limpeza/teste sobre dados reais nem publicação. Provisionamento nativo com sudo foi autorizado expressamente; o app não usa root. 14 registros npm de build/dev (2 low, 12 moderate), sem vulnerabilidade de produção na consulta registrada. Rust 1.93.0 local; GCC no host e builder Debian rootless. [Auditoria atual](evidence/f4/dependency-audit.md) inclui os avisos RustSec GTK3 abertos.


## Incremento automático 0.1.1

- [x] Pedido posterior do usuário substitui seleção manual obrigatória: CTA Analisar computador, sem onboarding/picker obrigatório; modo avançado opcional.
- [x] Descoberta backend de home/árvores próprias/volumes locais montados; `/` não é root destrutiva, outros UIDs/rede/FS incerto/sistema protegidos e cobertura parcial explícita.
- [x] Exclusões/proteções/revogações preservadas na redescoberta; root parcial não é licença para remover conteúdo incerto.
- [x] Manifestos completos selecionados de scan automático parcial podem ser revisados; cancelados/incompletos seguem bloqueados e confirmação nativa exibe a cobertura parcial.
- [x] 93 testes Rust, 3 lanes isoladas adicionais (2 mounts + 1 ownership), 9 unitários frontend e 20 E2E Chromium; novo fluxo native/IPC em fixtures e pacotes 0.1.1 abertos em Ubuntu/Fedora isolados. [Evidências](evidence/automatic/acceptance.md).
- [x] Efeito do kernel sobre atime de diretórios root-owned documentado, sem ocultar o teste inicial que o revelou. Nenhum scan/teste sobre dados pessoais foi executado.


## Incremento de experiência e confiança 0.1.2

- [x] Descobertas reais durante análise, sem porcentagem/tempo inventado, até quatro itens e pausa de movimento.
- [x] Som opt-in, silencioso em segundo plano, sem antecipar confirmação do backend; Inter local e licença.
- [x] Proteções/exclusões/revogações persistidas privadamente; JSON incompleto, links e versões desconhecidas bloqueiam a análise.
- [x] Guia de recuperação por outcome; journals sem encerramento confirmado aparecem como UNKNOWN, sem replay ou restauração automática.
- [x] Índice pytest nodeids verificado com revisão individual e witnesses; estado de falhas/plugins preservado; orçamento de leitura conservador.
- [x] Instalação em staging; atualização por versão; desinstalação simulada por padrão, manifesto verificado e retomada de interrupção.
- [x] Gates adicionais de CI configurados; execução remota não realizada.
- [ ] Revisão humana de segurança, participantes, sessões físicas GNOME/KDE/Wayland e assinatura/publicação permanecem externos.
- Evidência corrente: [aceite 0.1.2](evidence/launch/acceptance.md). Resultados de versões anteriores não aprovam automaticamente este incremento.


## Incremento de polimento visual e UX 0.1.14 — 03/11/2026

Quatro commits sobre `chore(release): 0.1.13` (modelo, interface, harness nativo e docs); versão trocada em `chore(release): 0.1.14`. Revisão independente por GPT-6.1 Terra (crítica da proposta mais 3 rodadas de visual e UX) e GPT-6.1 Sol (3 rodadas de código e segurança). Detalhes em [ux-review-0.1.14](ux-review-0.1.14.md), [ADR 0002](adr/0002-ipc-contract-guard.md) e [ADR 0003](adr/0003-measured-visuals.md).

- [x] Contrato IPC validado antes de aplicar o resultado; estimativa inválida bloqueia a limpeza; nenhuma exceção de dado inválido deixa a tela vazia.
- [x] Contraste: hover do primário, bordas de controle, aviso de recuperação, anel, marca e tema escuro. Escala tipográfica com ações em 14 px.
- [x] Títulos funcionais, navegação reordenada, estado da análise na sidebar e faixa estreita com indicação de rolagem.
- [x] Visão geral com gráfico só de valores medidos, cards e projetos com composição por risco somando só tamanhos conhecidos, revisão com risco real e "Exige cuidado" como nota, lote seguro rotulado honestamente, drawer de detalhes, simulador agrupado, relatório por estado e histórico com estado próprio.
- [x] Foco do teclado nunca atrás da barra de seleção fixa (WCAG 2.4.11), medido em Chromium e WebKit.
- [x] Lista da Visão geral renderizada só quando aberta: 10.000 itens no WebKit passam (no HEAD esse caso falhava; 1.000 itens caíram de 18,2 s para 2,2 s).
- [x] Testes do E2E gravam evidências em `test-results/evidence`; `INODUNE_EVIDENCE=1` regenera `docs/evidence` de propósito.
- [x] Harness nativo `native-automatic-e2e.py` atualizado: ele já estava desatualizado no HEAD (seleção do `target/` Cargo desde `feat(clean): allow reviewed recreatable tool caches`, botão só da demonstração e título antigo de fixture). Ganhou `INODUNE_EVIDENCE_DIR` para execuções de verificação.
- [x] Verificação local: `cargo fmt`; `clippy -D warnings` dos default-members e do desktop com `fixture-tests`; 246 testes Rust distintos (247 linhas "passed", 3 ignorados), mais 11 + 1 do desktop; typecheck, lint e format; 50 unitários frontend; 45 E2E Chromium; 43 E2E WebKit (MiniBrowser WPE); unittest de `scripts/tests`; `test-user-lifecycle.py`; jornada nativa WebKitGTK/IPC standalone em Xvfb com fixtures temporárias (PASS).
- [ ] Os mesmos gates externos continuam abertos: sessão interativa Wayland/GNOME/KDE, leitor de tela real, zoom de 200% numa sessão real, participantes, CI remoto (não há remoto configurado), assinatura e publicação, revisão humana de segurança da deleção.

## Incremento de cobertura e revisão geral — 25 e 26/12/2026 (0.1.16)

- [x] Registro único de detectores ([ADR 0004](adr/0004-detector-registry.md)) e novos caches de ferramentas; `uv.cache` só como inventário.
- [x] Lixeira: arquivo solto removível, itens nunca pré-marcados e plano com destino Lixeira sem beco sem saída.
- [x] Limite de registro conferido antes de começar; histórico cheio avisado antes.
- [x] RUSTSEC-2026-0650 corrigido, com teste de regressão. Publicado antes, na 0.1.15.
- [x] Textos do backend e desinstalação em inglês; teste de cobertura das traduções.
- [x] Verificação local, sempre com fixtures: fmt e clippy limpos; 270 testes Rust e 13 do desktop, sem falhas, 3 ignorados; typecheck, lint, formatação e 61 unitários do frontend; 98 E2E em Chromium e WebKit; ciclo de instalação; auditorias sem vulnerabilidade; jornada nativa em Xvfb.
- [x] Instabilidade conhecida: a jornada nativa passou em todas as execuções isoladas, mas com dez cópias em paralelo 5 de 50 perderam a conexão, e uma falhou ao lado do Playwright. Nas cinco, app e driver continuavam vivos e a sessão respondeu em seguida; o log do proxy registra "connection reset". Indica o `tauri-driver`, não o app, mas não houve comparação com o `main`. Rodar isolada.
- [x] DEB, RPM, tarball, SBOMs e checksums gerados e validados. Instalados e abertos em contêineres Ubuntu 24.04.5 e Fedora 44, em Xvfb e sem rede. São pacotes de teste, ainda com o número 0.1.14, e não devem ser distribuídos.
- [x] Revisão do código de exclusão pela IA que o escreveu, em 26/12/2026: três falhas reproduzidas e corrigidas e uma correção preventiva ([detalhes](release-readiness.md)). Não é revisão humana nem independente.
- [ ] CI remoto: exigido nos checks do [pull request 18](https://github.com/caiolombello/inodune/pull/18) antes do merge, e no `main` antes da tag.
- [ ] Não implementado: inovações P1 e P2 ([lista](innovation-backlog.md)).
- [x] Harnesses nativos das fases 1 a 4 (`native-e2e`, `native-cleanup-e2e`, `native-reviewed-e2e`, `native-polish-e2e`) removidos por decisão do mantenedor: não funcionavam desde que o onboarding obrigatório saiu. As evidências daquelas fases continuam citando os scripts, que estão no histórico do Git.
- [ ] Gates externos continuam abertos: revisão humana da exclusão, participantes, leitor de tela, sessão real em GNOME/KDE/Wayland e assinatura.
