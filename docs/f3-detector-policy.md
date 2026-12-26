# Fase 3: subconjuntos verificados e proteção por incerteza

## Git permanece somente leitura

O core executa `/usr/bin/git` apenas dentro do Bubblewrap, com a raiz aprovada montada por descritor **read-only**, runtime confiável, namespaces isolados, sem rede e sem HOME/config global. Usamos `--no-optional-locks`, `worktree list --porcelain -z`, `status --porcelain=v2 -z --branch`, `--ignore-submodules=all` e inspeção separada de gitlinks/`.gitmodules`. Hooks e fsmonitor são desabilitados; entradas, refs, gitdir e mounts são verificados antes dos comandos. Timeout por comando: 4 s; inspeção: 30 s; saída: 1 MiB; máximo 256 worktrees. Ausência/erro da sandbox produz inventário protegido, sem fallback para Git no host.

O FD usado no bind não fica disponível ao Git: Bubblewrap o fecha após montar. Há teste isolado de tentativa de escapar por `/proc/self/fd/0`, include externo e fsmonitor com sentinel fora da raiz, mas dentro do TempDir do teste. Nenhum dado real foi acessado.

Principal, dirty, untracked, ignored, locked, detached, sem upstream, commits ahead, submódulos e todos os estados incertos ficam protegidos. Mesmo `ahead=0` só compara tracking refs locais: **não prova publicação remota atual nem ausência de uso**. Não fazemos fetch, login ou inferência por idade. A alternativa segura à remoção opcional/prune da base é disponibilizar inventário explicável e manter essas ações indisponíveis enquanto a prova não existir. Não implementamos uma opção que transforme confirmação humana em suposta prova técnica. Nenhum `worktree remove/prune` foi executado, nem em testes.

Verificado aqui com Git 2.56.0 e Bubblewrap 0.12.0. Fontes: [git worktree](https://git-scm.com/docs/git-worktree), [git status](https://git-scm.com/docs/git-status), [git ls-files](https://git-scm.com/docs/git-ls-files), [Bubblewrap](https://github.com/containers/bubblewrap/blob/main/bubblewrap.c). Versões sem `--ro-bind-fd` falham fechadas.

## Providers Terraform (0.1.5)

A varredura não lê nem calcula hash dos binários de providers. Inventaria metadados de pacotes no layout padrão, com exatamente um executável de nome reconhecido e LICENSE/ LICENSE.txt. Arquivos acima de 2 GiB ou pacotes acima de 4 GiB ficam protegidos com motivo explícito. Dono, permissões, hardlinks, symlinks e mudanças de identidade continuam bloqueando o plano.

A partir do diretório que contém `.terraform`, procuramos o lock mais próximo subindo até a primeira raiz Git (`.git`, inclusive marcador de worktree) ou a raiz aprovada da análise, incluindo esse limite. Também consideramos os locks em `environments/*` de cada ancestral visitado nesse limite, conservadoramente, mesmo sem inferir a relação entre módulos. Nenhum symlink é seguido. Locks relevantes ilegíveis ou com sintaxe desconhecida bloqueiam; lock ou ambiente em symlink recusa a avaliação inteira, mantendo todas as versões protegidas com motivo symlink. Somente NOENT significa lock ausente. Sem nenhum lock relevante, o pacote fica protegido.

Versões referenciadas por qualquer lock relevante ficam protegidas. Versões não referenciadas podem ser revisadas individualmente. SHA-256 é calculado somente sob demanda, na preparação do plano e na revalidação anterior à limpeza; não certifica origem nem assinatura. Locks e seleção de versões são revalidados na preparação e antes de cada movimentação. A confirmação nativa, validade e uso único do plano, staging e Lixeira continuam obrigatórios. O inodune não detecta uso de providers. Estado, backend, módulos, scripts e locks são preservados.

## Cargo

Apenas o JSON **diagnóstico** de fingerprints do Cargo 1.93.0 no layout `target/{debug,release}/.fingerprint/<package>-<16hex>/<unit>.json`, com schema conhecido de 11 campos, manifesto sibling e hash pareado válido, pode ser revisado. Leitura limitada a 1 MiB, descritores sem links/mounts, metadados antes/depois e reabertura comparados. Cargo.toml e hash pareado são witnesses e permanecem. Nenhum binário final, arquivo de hash, dep-info, incremental, script ou diretório é removido. O layout é detalhe interno sujeito a mudança: versões/schema não reconhecidos permanecem protegidos. O custo de recompilação não é cronometrado nem inventado.

Fonte fixada: [Cargo rust-1.93.0 fingerprint](https://github.com/rust-lang/cargo/blob/rust-1.93.0/src/cargo/core/compiler/fingerprint/mod.rs), [build cache](https://doc.rust-lang.org/cargo/reference/build-cache.html). O JSON serve a diagnóstico de dirty fingerprints, não é artefato necessário à distribuição do projeto. A implementação remove somente essa folha; o contêiner `target` protegido tem bytes dos subconjuntos subtraídos para não somá-los duas vezes.

## Outros caches e UX

### Pytest: somente o índice `nodeids`

Dentro do `.pytest_cache` padrão, apenas `v/cache/nodeids` pode aparecer como candidato individual de revisão. A prova exige conteúdo JSON como lista ordenada, sem duplicatas, até 100.000 strings e 16 KiB por string; tamanho máximo de 4 MiB; arquivo regular, proprietário atual e sem hardlinks; os marcadores `README.md`, `.gitignore` e `CACHEDIR.TAG` precisam corresponder byte a byte a `CACHEDIR_FILES` de pytest 9.1.0. Antes de ler conteúdo, o scan reserva 8.437.774 bytes por possível candidato: duas leituras limitadas de `nodeids` a 4 MiB + 1 e quatro passes conservadores de três marcadores a 4 KiB + 1 cada. O quarto passe cobre futuras revalidações; atualmente a captura final de witnesses usa apenas `fstat`. A reserva cabe no orçamento compartilhado de 512 MiB do scan; se não couber, não se propõe candidato. Os testes usam uma fixture com 64 bytes de `nodeids`, mas a reserva considera o pior caso para evitar que crescimento concorrente ultrapasse o orçamento.

O efeito explicado é perder a memória usada por `--new-first` até o pytest executar novos testes. A folha fica `Review` e desmarcada por padrão; a execução revalida conteúdo, identidade e marcadores e não remove o diretório `.pytest_cache`. `lastfailed`, `stepwise`, dados de fixtures, plugins, outros formatos e diretórios configurados/customizados permanecem protegidos. Fontes oficiais: [cache how-to do pytest 9](https://docs.pytest.org/en/9.0.x/how-to/cache.html), [referência de configuração/rootdir](https://docs.pytest.org/en/9.0.x/reference/customize.html), [fonte tagueada pytest 9.1.0](https://github.com/pytest-dev/pytest/blob/9.1.0/src/_pytest/cacheprovider.py) e [cópia raw oficial com NFPlugin](https://raw.githubusercontent.com/pytest-dev/pytest/9.1.0/src/_pytest/cacheprovider.py). O detector versionado `pytest-9.1-nodeids-layout-v1` declara apenas compatibilidade com esse formato verificado; não identifica a versão instalada. Tampouco lê a configuração efetiva `cache_dir` nem prova dependência atual do usuário em `--new-first`; por isso exige revisão explícita. Marcadores/schema diferentes e caminhos customizados ficam protegidos.

Os demais caches (npm, pip, Next.js, mypy, Ruff, Cargo, Go, navegadores e outros) estão em [detectors.md](detectors.md), com regra, fonte e custo de refazer. Todos exigem revisão: começam desmarcados, a confirmação nativa mostra impacto e reconstrução, e vários itens revisados podem entrar no mesmo plano. Na CLI, `--review DETECTOR` seleciona os itens daquele detector. Caminhos não conferem autoridade.

A execução de folhas revisadas usa o mesmo protocolo F2 de captura privada, witnesses, revalidação e resultados reais. A janela residual contra código hostil do mesmo UID permanece documentada; não há imunidade, rollback automático ou ganho de espaço atribuído falsamente.

## Guardas adicionais de privacidade e permissões

Aprovar diretamente `.codex/sessions/...` como projeto não reduz sua proteção: a regra de namespace olha o caminho completo e o planejador a verifica novamente. Git exclui o conteúdo dos namespaces de agentes com pathspecs fixos; o estado reportado nunca é anunciado como prova de árvore inteira limpa. Há teste com JSONL de fixture rastreado pelo Git e sem permissão de leitura. [Semântica oficial de pathspec](https://git-scm.com/docs/gitglossary#Documentation/gitglossary.txt-aiddefpathspecapathspec).

Manifests/locks/hashes usados como witnesses não podem ser graváveis por terceiros. O armazenamento da Lixeira e de relatórios também valida seus ancestrais antes de criar dados; ancestrais públicos graváveis são recusados, exceto diretórios temporários sticky pertencentes a root, que protegem filhos pertencentes ao usuário. Permissões existentes nunca são alteradas silenciosamente.
