# ADR 0004 — Registro único de detectores e reconhecimento por local padrão

Status: aceito, 25/12/2026; itens 5 e 8 completados em 26/12/2026. A revisão humana de segurança dos novos caminhos de exclusão **não foi feita** e o gate continua aberto. Em 26/12/2026 a IA que escreveu as mudanças as revisou, e o mantenedor decidiu publicar a 0.1.16 com esse risco. Achados e limites em [release-readiness](../release-readiness.md).

## Contexto

Até a 0.1.14, a pergunta "este detector pode ser limpo?" era respondida por quatro listas mantidas à mão: scanner, executor, CLI e desktop. Elas já tinham divergido: `uv.cache` podia entrar no lote de um clique, embora a documentação do uv diga que nunca é seguro alterar esse cache por fora.

A cobertura também era estreita. Em uma home sintética de 477 MiB com caches comuns de desenvolvimento, só 115 MiB tinham alguma ação. Caches grandes e recriáveis (crates do Cargo, build do Go, navegadores do Playwright, cache de navegadores) apareciam sem explicação ou não apareciam.

## Decisão

1. **Um registro só.** `crates/inodune-core/src/detectors.rs` define, para cada detector: se há remoção (`handling`), como o executor revalida cada arquivo (`validation`), se entra no lote de um clique, se aceita revisão, o que acontece com credenciais, o marcador de conclusão, a dica de reconstrução e a fonte oficial. Scanner, plano, executor, CLI e desktop leem daqui. Um id desconhecido não tem caminho de remoção.
2. **Local padrão, nunca só o nome.** Um cache de ferramenta é reconhecido pelo local documentado, a partir de `HOME`, `XDG_CACHE_HOME` e `XDG_DATA_HOME`. Uma pasta chamada `yarn` em outro lugar não é cache. Locais trocados por configuração da ferramenta (`GOCACHE`, `CARGO_HOME`, `store-dir`…) não são seguidos.
3. **Tudo que é novo entra como Revisar**, desmarcado. O lote de um clique não cresceu; perdeu o `uv.cache`.
4. **Só inventário quando a ferramenta controla o conteúdo** com índice, trava ou hardlink, ou quando pode haver cópia única: uv, módulos do Go, pnpm, Bun, Gradle, repositório Maven, pre-commit, Hugging Face e JetBrains. O app mostra o tamanho e o comando oficial. O planejador recusa esses ids mesmo que cheguem forjados.
5. **O marcador sai primeiro.** Algumas ferramentas confiam em um arquivo que diz "esta entrada está completa" (`.cargo-ok`, `.yarn-metadata.json`, `INSTALLATION_COMPLETE`). Ele é removido antes dos demais; uma limpeza interrompida deixa uma entrada que a ferramenta refaz, e não uma entrada quebrada em que ela confia. Se o marcador não puder sair, o resto da entrada fica.
6. **Playwright só com marcador.** `~/.cache/ms-playwright` também guarda perfis de navegador do Playwright MCP, com logins. Só pastas com `INSTALLATION_COMPLETE` podem sair.
7. **O plano cabe no journal.** O planejador soma o custo do journal por arquivo e recusa antes de começar. Antes, um plano aceito de 100 mil arquivos podia passar de 64 MiB de journal e parar no meio.
8. **Dentro de um cache conhecido, regra de projeto não vale.** Um cache pode ser encontrado por outro caminho, quando `~/.cache` ou `~/go` é um link para outro disco, ou a análise pode começar dentro dele. Nos dois casos ele só é listado, sem remoção. Para isso o scan resolve uma vez o caminho real de cada local do registro. Os caches de navegador ficam fora dessa resolução, porque não guardam nada que as regras de projeto reconheçam.
9. **Na falta de resposta, proteger.** Se não der para ler o que a regra manda manter em um local, o item inteiro fica protegido.

## Evidência

- Testes em `crates/inodune-core/tests/tool_caches.rs` e `crates/inodune-clean/tests/tool_caches_exec.rs`, só com fixtures temporárias.
- Cargo 1.93.0 real sobre uma cópia temporária: depois de limpar `registry/src`, `cargo build --offline` passa e extrai as crates de novo. Com a limpeza interrompida (marcador removido e arquivos faltando), também passa. Contraprova: faltando arquivos **com** o marcador mantido, o build falha. Depois de limpar `registry/cache`, o build offline falha até haver rede, e a dica do item diz isso.
- Go, Yarn, Composer, Maven e Gradle não estavam instalados na máquina de teste. A recuperação deles se apoia só na documentação e no código-fonte citados em [detectors.md](../detectors.md).
- Nem o Composer nem o Chromium escrevem literalmente "é seguro apagar". O primeiro documenta o local e o comando `clear-cache`; no segundo, o local e as pastas `Cache` e `Code Cache` vêm do código-fonte. É um dos motivos para exigirem revisão.

## Consequências

- Incluir um detector é editar um lugar só, com fonte oficial obrigatória (há teste). Isso abre um caminho de exclusão e pede revisão como tal.
- **Limpezas com muitos arquivos são lentas.** O executor sincroniza o disco sete vezes por arquivo na exclusão permanente, e mais na Lixeira. Limpar cerca de 13 mil arquivos de `registry/src` levou 9min48s em build de debug sobre btrfs, algo como 23 arquivos por segundo. O custo já existia, mas aparece mais com estes caches. Agrupar sincronizações muda a garantia de recuperação após queda e fica para um ADR próprio, com revisão humana.
- Um nome de credencial dentro do cache continua protegido, mesmo sem ser credencial: `winnow/src/token/` fica no lugar. O Cargo refaz a crate porque o marcador saiu.

## Alternativas

- **Executar o comando da ferramenta** (`go clean`, `npm cache clean`): daria autoridade de exclusão a um processo externo, sem manifesto nem relatório por arquivo. Continua fora.
- **Reconhecer por nome de pasta em qualquer lugar:** cobre caches movidos, mas troca prova por palpite.
