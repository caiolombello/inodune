# Arquitetura

O Inodune é um workspace Rust com um app desktop Tauri 2. O backend decide e executa; a interface só mostra e pede. As decisões estão nos [ADRs](adr/).

## Módulos

| Módulo | Responsabilidade |
| --- | --- |
| `inodune-core` | Descoberta, análise somente leitura, [registro de detectores](adr/0004-detector-registry.md), Git em sandbox, credenciais, risco |
| `inodune-clean` | Planos efêmeros, executor por descritores, Lixeira, journal, histórico e diagnósticos |
| `inodune-apps` | Inventário de programas (pacotes, Flatpak, Snap, Steam) e desinstalação com prévia |
| `inodune-cli` | Os mesmos `core` e `clean` no terminal |
| `apps/desktop/src-tauri` | Comandos tipados, diálogos nativos e proteções persistidas |
| `apps/desktop/src` | Interface Svelte 5, TypeScript estrito e tokens CSS |

O desktop fica fora de `default-members` porque exige bibliotecas nativas. Verifique-o com `-p inodune-desktop`.

## Fronteira de confiança

A interface é não confiável.

- Só IDs opacos cruzam o IPC: escopo, análise, candidato e plano com hash. Nenhum caminho vindo da interface autoriza exclusão.
- A lista de comandos é fechada, com permissões por comando. Não há API genérica de arquivos, shell ou rede, e a CSP bloqueia origens externas.
- A resposta também é conferida: `validateScanResult` recusa um resultado fora do contrato antes de mostrá-lo ([ADR 0002](adr/0002-ipc-contract-guard.md)).
- A confirmação final é um diálogo nativo aberto pelo backend.

A área privada não isola o app de outro processo do mesmo usuário. Ver [ameaças](threat-model.md).

## Do scan ao relatório

1. **Descoberta.** `discovery` lê `/proc/self/mountinfo` e percorre diretórios estruturais por descritores. Encontra a home, árvores do usuário e volumes locais. `/` nunca vira raiz de limpeza.
2. **Análise.** Cada raiz fica retida por descritor, com `openat2` sem links nem troca de mount. O detector propõe; a política só pode tornar o risco mais restritivo. Cobertura incompleta é declarada.
3. **Plano.** `PlanSession` guarda testemunhas de cada arquivo, vale 120 segundos e é consumido uma vez. Limites: 5 mil itens, 100 mil arquivos, 32 MiB de caminhos e o orçamento do journal. Exceder recusa o plano antes de qualquer alteração.
4. **Execução.** Cada arquivo é capturado em área privada, comparado de novo e só então removido ou enviado à Lixeira. Arquivos alterados são preservados. Ver [protocolo de limpeza](cleanup-protocol.md).
5. **Relatório.** O journal registra intenção e resultado. Sem encerramento confirmado, o estado é `UNKNOWN`; não há replay nem restauração automática.

Uma análise automática parcial ainda pode gerar plano para itens com manifesto completo, e a confirmação nativa avisa o que ficou sem examinar. Uma análise cancelada nunca gera plano.

Uma trava curta serializa mudança de escopo, criação de plano e reserva de execução. Mudar escopos, exclusões ou proteções invalida análises e planos anteriores.

## O que fica gravado

| Dado | Local |
| --- | --- |
| Journals e relatórios: caminhos e resultados, sem conteúdo | `XDG_STATE_HOME/inodune/reports` |
| Proteções, exclusões e revogações | `XDG_CONFIG_HOME/inodune/protection-v1.json` |
| Falhas do app: versão, horário, arquivo de código e linha | `XDG_STATE_HOME/inodune/crashes` |
| Idioma, tema, movimento e som | armazenamento local da interface |

Todo JSON lido do disco é dado, nunca autoridade: tem limite de tamanho, versão, dono e permissão conferidos. O histórico não é podado sozinho; ao encher (200 arquivos ou 128 MiB), o app recusa novas limpezas e diz o que mover.

Nenhuma prova de exclusão é guardada entre análises. Isso custa tempo a cada scan, mas evita agir sobre um estado antigo.

## Leitura sem efeito colateral

Arquivos e pastas do usuário são abertos com `O_NOATIME`. Em diretórios estruturais do root o kernel não permite isso a um usuário comum, então o `atime` deles pode mudar na descoberta. Conteúdo e permissões nunca mudam.

## Build e pacotes

A feature `fixture-tests` cria raízes temporárias para testes e não compila em release. Os binários saem de um container Debian 12 sem rede; ver [pacotes Linux](packaging-linux.md). O catálogo de componentes só existe na demonstração.

## Fontes

[mountinfo](https://man7.org/linux/man-pages/man5/proc_pid_mountinfo.5.html), [open](https://man7.org/linux/man-pages/man2/open.2.html), [openat2](https://man7.org/linux/man-pages/man2/openat2.2.html), [capabilities do Tauri](https://v2.tauri.app/security/capabilities/), [permissões do Tauri](https://v2.tauri.app/security/permissions/), [Svelte 5](https://svelte.dev/docs/svelte/$state).
