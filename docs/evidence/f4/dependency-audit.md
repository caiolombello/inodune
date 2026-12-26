# Dependências — F4, 01/11/2026

Consulta local, separada de testes, revisão de código e aprovação de release. Nenhuma supressão transforma aviso em correção.

- `npm audit --json --fetch-timeout=30000 --fetch-retries=0`: 14 registros, 2 low e 12 moderate em dependências de desenvolvimento. `npm audit --omit=dev` reportou zero. [JSON completo](npm-audit.json), [produção](npm-production-audit.json). A primeira chamada sem timeout demorou e não foi tomada como resultado; as consultas limitadas terminaram. Sem downgrade forçado indicado como “fix”.
- `cargo-audit 0.22.2`, DB RustSec `2295466c4e9df26647fd67d8fa1c705ac2fc7f81` (atualização 30/10/2026): zero entradas em `vulnerabilities`, mas **dois avisos**. [JSON](rustsec-audit.json). Não interpretar “zero vulnerabilities” como ausência de risco.

| Aviso | Alcance e decisão |
| --- | --- |
| [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html), glib 0.18.5, `VariantStrIter` unsound | `tauri 2.12.5 → gtk 0.18.2 → glib 0.18.5` e WebKitGTK compartilham a série. Correção publicada requer glib ≥0.20, incompatível com `gtk ^0.18`; forçar dependência direta cria outra família de tipos. A proposta de backport [PR 2009](https://github.com/gtk-rs/gtk-rs-core/pull/2009) foi fechada sem merge; [discussão de release](https://github.com/gtk-rs/gtk-rs-core/issues/2010). Não foi encontrada chamada `array_iter_str` fora da implementação/docs/testes nos fontes baixados, mas isso não prova inacessibilidade universal. Mantido lockfile, aviso aberto e revisão humana pré-release; sem fork silencioso ou alegação de corrigido. |
| [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html), proc-macro-error 1.0.4 sem manutenção | Entradas inversas são `glib-macros` e `gtk3-macros`, de compilação. Sem substituto compatível direto no grafo atual. Risco de manutenção registrado separadamente; não é evidência de exploração no binário. |

Repetir auditoria antes de qualquer publicação, revisar novos avisos e acompanhar uma cadeia Tauri/GTK suportada que remova os avisos. SPDX e SHA256SUMS são inventários/checksums locais, não assinatura nem prova de alcance de vulnerabilidades. CI remoto, auditoria humana e validação de produção não foram executados.

## Reauditoria de 25/12/2026

`cargo audit` com a base RustSec do dia: **zero vulnerabilidades e três avisos**. `npm audit`: zero, incluindo desenvolvimento; `npm audit signatures` sem falha. O texto acima fica como registro de 01/11/2026.

| Advisory | Situação |
| --- | --- |
| [RUSTSEC-2026-0650](https://rustsec.org/advisories/RUSTSEC-2026-0650.html), `serde_json` | **Afeta a 0.1.14 publicada.** Um JSON pequeno lido na análise encerrava o app. Reproduzido com 1.0.154 e corrigido com 1.0.157; há teste de regressão. Só chega aos usuários com uma nova versão. |
| RUSTSEC-2026-0543, `chrono` sem manutenção | Aberto. Sem falha explorável descrita. Trocar por `jiff` ou `time` é trabalho à parte. |
| RUSTSEC-2024-0370, `proc-macro-error` sem manutenção | Aberto, só em compilação, preso à cadeia GTK 3. |
| RUSTSEC-2024-0429, `glib` 0.18.5 | Aberto. A correção exige `glib` 0.20, incompatível com `gtk ^0.18`. |

As dependências npm foram resolvidas só com versões publicadas até 18/12/2026, para não adotar pacotes com menos de uma semana.

## Atualização de 26/12/2026, depois da 0.1.16

Vale para o `main` e só chega aos usuários na próxima versão.

| Dependência | De | Para | Uso |
| --- | --- | --- | --- |
| `sha2` | 0.10.9 | 0.11.3 | Impressões digitais do plano de limpeza e provas do Terraform |
| `getrandom` | 0.3.4 | 0.4.4 | Identificadores de planos e registros |
| `base64` | 0.22.1 | 0.23.1 | Leitura das provas do Terraform |
| `libloading` | 0.7.4 | 0.9.1 | Abertura da `libflatpak` do sistema |
| `@lucide/svelte` | 1.66.0 | 1.94.0 | Ícones |
| `@tanstack/svelte-virtual` | 3.13.50 | 3.14.4 | Lista longa |
| `svelte-check` | 4.7.7 | 4.8.1 | Só desenvolvimento |
| `actions/checkout` | 4.2.2 | 7.0.1 | CI e pacotes |
| `actions/setup-node` | 4.4.0 | 7.2.0 | CI e pacotes |

Nenhuma linha de código do app mudou. `sha2` e `getrandom` participam da exclusão, então a revisão humana pendente deve considerar as versões novas. O `Cargo.lock` ganhou `libloading` 0.9.1 e, por causa do `sha2`, sete pacotes, todos MIT ou Apache-2.0; a versão 0.10.9 do `sha2` continua lá pelo Tauri.

`cargo audit`: zero vulnerabilidades e os mesmos três avisos de 25/12/2026. `npm audit`: zero, incluindo desenvolvimento; `npm audit signatures` sem falha. As versões npm têm pelo menos uma semana de publicação.

Ficaram de fora, com regra no `dependabot.yml` para não voltarem toda semana:

- **`glib` e `gio`:** presos em 0.18 pelo GTK 3 do Tauri. O aviso RUSTSEC-2024-0429 continua aberto, e a regra não o esconde no GitHub.
- **TypeScript 7:** o `typescript-eslint` 8.77.0 aceita só versões abaixo de 6.1.
- **`@types/node` 26:** o projeto roda em Node 24, e os tipos precisam acompanhar.

Remover cada regra quando o motivo deixar de valer.
