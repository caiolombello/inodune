/**
 * English for texts written by the Rust side, one entry per sentence.
 * `{…}` marks a value filled in at run time and must appear in the same
 * order in both languages. `backend-text.test.ts` reads the Rust sources and
 * fails when a sentence has no entry here.
 */
export const backendEn: Record<string, string> = {
  'Aguarde a limpeza em andamento.': 'Wait for the current cleanup to finish.',
  'Inodune · Escolha conteúdo para inventário protegido (somente leitura)':
    'Inodune · Choose content for a protected inventory (read-only)',
  'Inodune · Escolha a pasta XDG thumbnails (somente leitura)':
    'Inodune · Choose the XDG thumbnails folder (read-only)',
  'Inodune · Escolha uma pasta de projetos para analisar (somente leitura)':
    'Inodune · Choose a projects folder to analyze (read-only)',
  'Para miniaturas, selecione a pasta XDG chamada thumbnails.':
    'For thumbnails, select the XDG folder named thumbnails.',
  'Nenhum outro diretório de imagens é tratado como cache.':
    'No other image folder is treated as a cache.',
  'Estado indisponível': 'State unavailable',
  'Aguarde a análise em andamento.': 'Wait for the current analysis to finish.',
  'Limite de 32 escopos aprovados; remova um antes de adicionar outro.':
    'Limit of 32 approved scopes; remove one before adding another.',
  'Escopo não aprovado': 'Scope not approved',
  'Já existe uma análise em andamento.': 'An analysis is already running.',
  'A análise automática foi interrompida.':
    'The automatic analysis was interrupted.',
  'Nenhuma limpeza executada.': 'No cleanup was performed.',
  'Iniciando análise somente leitura': 'Starting the read-only analysis',
  'A análise foi interrompida por uma falha interna.':
    'The analysis was interrupted by an internal failure.',
  'Análise inexistente': 'Analysis not found',
  'Análise expirada ou desconhecida': 'Analysis expired or unknown',
  'A análise está bloqueada porque as proteções salvas não puderam ser validadas.':
    'The analysis is blocked because the saved protections could not be validated.',
  'Corrija o armazenamento local e tente novamente.':
    'Fix the local storage and try again.',
  'Aguarde a análise terminar': 'Wait for the analysis to finish',
  'Item não aprovado': 'Item not approved',
  'A aprovação da pasta foi revogada.':
    'The approval for this folder was revoked.',
  'Conteúdo protegido não pode ser autorizado para limpeza.':
    'Protected content cannot be authorized for cleanup.',
  'A identidade do escopo mudou; analise novamente.':
    'The identity of the scope changed; analyze again.',
  'O item foi excluído da política do escopo; analise novamente.':
    'The item was excluded by the scope policy; analyze again.',
  'Já existe uma limpeza em andamento.': 'A cleanup is already running.',
  'Nenhum item seguro para limpar.': 'No item is safe to clean.',
  'Análise parcial do computador: áreas inacessíveis não foram examinadas.':
    'Partial analysis of the computer: inaccessible areas were not examined.',
  'Somente os manifestos selecionados e inteiramente validados estão autorizados.':
    'Only the selected and fully validated manifests are authorized.',
  '{} · {} estimados': '{} · {} estimated',
  'Plano: {}': 'Plan: {}',
  'Arquivos alterados serão preservados.':
    'Files that changed will be preserved.',
  'Pastas, código e estado não serão removidos.':
    'Folders, code and state will not be removed.',
  'Inodune · Confirmar plano de limpeza': 'Inodune · Confirm cleanup plan',
  'Limpeza cancelada na confirmação nativa.':
    'Cleanup canceled in the native confirmation.',
  'Nenhuma operação iniciada.': 'No operation was started.',
  'Execução interrompida por falha interna.':
    'The run was interrupted by an internal failure.',
  'Pode haver operações concluídas e arquivos na área de recuperação; refaça o inventário.':
    'Some operations may have finished and files may be in the recovery area; run the inventory again.',
  'Execução inexistente': 'Run not found',
  'Execução desconhecida': 'Unknown run',
  '1 item': '1 item',
  '{n} itens': '{n} items',
  'Histórico local não configurado.': 'Local history is not configured.',
  'Exportar relatório local · contém caminhos · escolha um NOVO arquivo':
    'Export local report · contains paths · choose a NEW file',
  'Não foi possível localizar a configuração local do Inodune.':
    'Could not locate the local Inodune configuration.',
  'Pasta de configuração inválida.': 'Invalid configuration folder.',
  'Não foi possível abrir a política de proteção local: {error}':
    'Could not open the local protection policy: {error}',
  'A política de proteção não pôde ser lida com segurança: {error}':
    'The protection policy could not be read safely: {error}',
  'A política de proteção precisa pertencer ao usuário atual, ter modo 0600 e link único.':
    'The protection policy must belong to the current user, have mode 0600 and a single link.',
  'A política de proteção excede o limite de 1 MiB.':
    'The protection policy exceeds the 1 MiB limit.',
  'Falha ao ler a política de proteção: {error}':
    'Failed to read the protection policy: {error}',
  'A política de proteção mudou durante a leitura; análise bloqueada.':
    'The protection policy changed while being read; analysis blocked.',
  'A política de proteção está inválida; análise bloqueada: {error}':
    'The protection policy is invalid; analysis blocked: {error}',
  'Não foi possível abrir o armazenamento privado de proteção: {error}':
    'Could not open the private protection storage: {error}',
  'A política de proteção excede o limite de 1 MiB; alteração não aplicada.':
    'The protection policy exceeds the 1 MiB limit; change not applied.',
  'Não foi possível criar a política pendente: {error}':
    'Could not create the pending policy: {error}',
  'Não foi possível gravar a política de proteção: {error}':
    'Could not write the protection policy: {error}',
  'Não foi possível publicar atomicamente a política de proteção: {error}':
    'Could not publish the protection policy atomically: {error}',
  'Não foi possível sincronizar a política de proteção: {error}':
    'Could not sync the protection policy: {error}',
  'Versão da política de proteção desconhecida; análise bloqueada.':
    'Unknown protection policy version; analysis blocked.',
  'Política de proteção contém mais caminhos que o limite permitido.':
    'The protection policy has more paths than allowed.',
  'Caminho excluído inválido.': 'Invalid excluded path.',
  'Caminho excluído precisa ser relativo e não pode escapar do escopo.':
    'The excluded path must be relative and cannot leave the scope.',
  'Profundidade de exclusão fora do limite.':
    'Exclusion depth is out of bounds.',
  'Caminho protegido inválido.': 'Invalid protected path.',
  'Caminho protegido não pode conter componentes ambíguos.':
    'The protected path cannot contain ambiguous components.',
  'Profundidade do caminho protegido fora do limite.':
    'Protected path depth is out of bounds.',
  'Já existe uma desinstalação em andamento': 'An uninstall is already running',
  'Pasta do aplicativo indisponível': 'Application folder unavailable',
  'Helper de desinstalação indisponível': 'Uninstall helper unavailable',
  'Canal indisponível': 'Channel unavailable',
  'Resposta indisponível': 'Response unavailable',
  'Resposta inválida do helper': 'Invalid response from the helper',
  'Plano inválido do helper': 'Invalid plan from the helper',
  'Plano ausente ou já consumido': 'Plan missing or already used',
  'ID de plano inválido': 'Invalid plan ID',
  'Desinstalação cancelada.': 'Uninstall canceled.',
  'Nada foi removido.': 'Nothing was removed.',
  'Resultado desconhecido; consulte o inventário.':
    'Unknown result; check the inventory.',
  'O helper não foi encerrado.': 'The helper was not terminated.',
  'Resposta inválida; resultado desconhecido':
    'Invalid response; unknown result',
  'Resultado desconhecido; não tente novamente sem consultar o inventário':
    'Unknown result; do not try again before checking the inventory',
  'Confirmação aberta no Steam.': 'Confirmation opened in Steam.',
  'O inodune não confirma a remoção.': 'Inodune does not confirm the removal.',
  'IDs RPM inválidos': 'Invalid RPM IDs',
  'Binário básico não verificável': 'Core binary could not be verified',
  'Nenhum binário básico verificável': 'No core binary could be verified',
  'consulta de inventário': 'inventory query',
  '{bin}: indisponível': '{bin}: unavailable',
  'stdout ausente': 'stdout missing',
  'stderr ausente': 'stderr missing',
  'Saída excede 8 MiB': 'Output exceeds 8 MiB',
  'Saída excede limite': 'Output exceeds the limit',
  'Saída não UTF-8': 'Output is not UTF-8',
  '{bin}: timeout de 20s': '{bin}: timed out after 20s',
  'Caminho não absoluto': 'Path is not absolute',
  'Componente inválido': 'Invalid component',
  'Não é arquivo regular': 'Not a regular file',
  'Arquivo não UTF-8': 'File is not UTF-8',
  'Inventário já está em andamento': 'An inventory is already running',
  'Inventário recusa execução como root':
    'The inventory refuses to run as root',
  'HOME ausente': 'HOME is missing',
  'ID inválido na fonte': 'Invalid ID in the source',
  'Fornece binário básico do sistema': 'Provides a core system binary',
  'Registro RPM inválido': 'Invalid RPM record',
  'Tamanho RPM inválido: {}': 'Invalid RPM size: {}',
  'Tamanho RPM inválido; tamanho desconhecido':
    'Invalid RPM size; size unknown',
  'Motivo de instalação DNF não prova autoria humana; sem sinal de uso':
    'The DNF install reason does not prove a person installed it; no usage signal',
  'mtime de dados compartilhado por ID: alteração não comprova execução':
    'mtime of data shared by ID: a change does not prove the app was run',
  'Registro Flatpak inválido': 'Invalid Flatpak record',
  'Tamanho Flatpak ilegível': 'Unreadable Flatpak size',
  'branch={}, arch={}; tamanho aproximado do Flatpak':
    'branch={}, arch={}; approximate Flatpak size',
  'Data do primeiro install retido nos logs; timezone local atual, histórico pode estar incompleto':
    'Date of the first install kept in the logs; current local time zone, history may be incomplete',
  'Registro dpkg inválido': 'Invalid dpkg record',
  'Installed-Size inválido: {}': 'Invalid Installed-Size: {}',
  'Installed-Size inválido; tamanho desconhecido':
    'Invalid Installed-Size; size unknown',
  'Log dpkg ilegível ou excede limite; datas parciais':
    'dpkg log unreadable or over the limit; partial dates',
  'Cabeçalho Snap ausente': 'Snap header missing',
  'Cabeçalho Snap inválido': 'Invalid Snap header',
  'Registro Snap inválido': 'Invalid Snap record',
  'Revisão desabilitada': 'Disabled revision',
  'Snap não informa tamanho nem data de instalação.':
    'Snap does not report size or install date.',
  'Abrir a confirmação de desinstalação do Steam?':
    'Open the uninstall confirmation in Steam?',
  'O Steam faz a remoção; o Inodune não confirma o resultado.':
    'Steam performs the removal; Inodune does not confirm the result.',
  '+ {} sem tamanho': '+ {} without a size',
  'Dependências que também serão removidas:':
    'Dependencies that will also be removed:',
  'Detalhe do PackageKit: {details}': 'PackageKit detail: {details}',
  'Nenhum pacote foi removido.': 'No package was removed.',
  'Confira a lista de programas antes de tentar de novo.':
    'Check the program list before trying again.',
  'Outros pacotes do sistema dependem deste; o PackageKit recusou a remoção.':
    'Other system packages depend on this one; PackageKit refused the removal.',
  'Autorização negada ou cancelada na janela de senha do sistema (polkit).':
    'Authorization denied or canceled in the system password window (polkit).',
  'A simulação foi cancelada.': 'The simulation was canceled.',
  'A transação foi cancelada antes de terminar.':
    'The transaction was canceled before it finished.',
  'Outros pacotes dependem desta seleção, e o Inodune não remove dependentes automaticamente.':
    'Other packages depend on this selection, and Inodune does not remove dependents automatically.',
  'Pacote protegido pelo sistema; o PackageKit não permite removê-lo.':
    'Package protected by the system; PackageKit does not allow removing it.',
  'Outro gerenciador de pacotes está em uso (apt, dnf ou atualização automática).':
    'Another package manager is in use (apt, dnf or an automatic update).',
  'Aguarde terminar e tente de novo.': 'Wait for it to finish and try again.',
  'O pacote não está mais instalado ou não foi encontrado.':
    'The package is no longer installed or was not found.',
  'Atualize a lista.': 'Refresh the list.',
  'O gerenciador de pacotes não conseguiu remover o pacote.':
    'The package manager could not remove the package.',
  'O resultado pode ser parcial.': 'The result may be partial.',
  'O PackageKit recusou a transação (código {code}).':
    'PackageKit refused the transaction (code {code}).',
  'O PackageKit recusou a transação (código {code}).{suffix} {check} Nada será repetido automaticamente.':
    'PackageKit refused the transaction (code {code}).{suffix} {check} Nothing will be repeated automatically.',
  'A transação foi interrompida pelo sistema; resultado desconhecido.':
    'The transaction was interrupted by the system; unknown result.',
  'O PackageKit terminou sem sucesso (código de saída {exit}) e não informou o motivo.':
    'PackageKit ended without success (exit code {exit}) and did not report why.',
  'PackageKit indisponível.': 'PackageKit unavailable.',
  'Verifique se o serviço está instalado e em execução; nenhum pacote foi removido.':
    'Check that the service is installed and running; no package was removed.',
  'Falha ao falar com o PackageKit: {}': 'Failed to talk to PackageKit: {}',
  'HTTP snapd inválido': 'Invalid snapd HTTP',
  'HTTP inválido': 'Invalid HTTP',
  'Chunk inválido': 'Invalid chunk',
  'JSON snapd inválido': 'Invalid snapd JSON',
  'Resposta snapd inválida': 'Invalid snapd response',
  'Resultado snapd inválido': 'Invalid snapd result',
  'Nome Snap inválido': 'Invalid Snap name',
  'Revisão Snap inválida': 'Invalid Snap revision',
  'Tamanho Snap ilegível': 'Unreadable Snap size',
  'libraryfolders ausente': 'libraryfolders missing',
  'Biblioteca inválida': 'Invalid library',
  'Biblioteca Steam recusada ou inválida (inclui symlinks)':
    'Steam library refused or invalid (symlinks included)',
  'Limite de entradas Steam': 'Steam entry limit',
  'ID Steam inválido': 'Invalid Steam ID',
  'AppState ausente': 'AppState missing',
  'Nome ausente': 'Name missing',
  'SizeOnDisk ilegível': 'Unreadable SizeOnDisk',
  'Última atualização Steam (não é uso): {t}':
    'Last Steam update (not usage): {t}',
  'Metadados locais Steam; tamanho lógico declarado, não espaço recuperável':
    'Local Steam metadata; declared logical size, not recoverable space',
  'Aleatoriedade indisponível': 'Randomness unavailable',
  'Plano inválido ou expirado; prepare novamente':
    'Plan invalid or expired; prepare it again',
  'A simulação mudou ou expirou; nada foi executado':
    'The simulation changed or expired; nothing was run',
  'Lista de remoção vazia ou acima do limite':
    'Removal list is empty or over the limit',
  'Identidade de remoção ambígua': 'Ambiguous removal identity',
  'Plano inteiro recusado: {} é essencial, kernel, sessão ou o próprio Inodune':
    'Whole plan refused: {} is essential, a kernel, part of the session or Inodune itself',
  'Simulação com IDs duplicados': 'Simulation with duplicate IDs',
  'ID de pacote inválido para a fonte': 'Package ID is invalid for this source',
  'Simulação não inclui o pacote solicitado; plano bloqueado':
    'The simulation does not include the requested package; plan blocked',
  'Confirmação delegada ao Steam': 'Confirmation handed to Steam',
  'Não foi possível abrir o Steam': 'Could not open Steam',
  'O Steam não confirmou abertura': 'Steam did not confirm it opened',
  'Seleção acima de 100 pacotes': 'Selection over 100 packages',
  'ID repetido na seleção': 'Repeated ID in the selection',
  'Simulação não inclui toda a seleção; plano bloqueado':
    'The simulation does not include the whole selection; plan blocked',
  'Seleção e ID principal não correspondem':
    'The selection and the main ID do not match',
  'Resolve ambíguo; escolha uma identidade instalada exata':
    'Ambiguous Resolve; choose an exact installed identity',
  'Resolve não corresponde ao pacote solicitado':
    'Resolve does not match the requested package',
  'Versão divergente no Resolve': 'Version mismatch in Resolve',
  'Fonte nativa inválida': 'Invalid native source',
  'ID não está no inventário: {id}': 'ID is not in the inventory: {id}',
  'Versão divergente na identidade': 'Version mismatch in the identity',
  'Snapshot de pacotes inválido': 'Invalid package snapshot',
  'Snapshot de pacotes ambíguo': 'Ambiguous package snapshot',
  'Snapshot de pacotes instalados vazio': 'Installed package snapshot is empty',
  'Plano não corresponde ao estado instalado; refaça o plano':
    'The plan does not match the installed state; prepare it again',
  'Pacote do plano ausente no snapshot':
    'Package from the plan is missing in the snapshot',
  'Estado final difere das remoções aprovadas; pacote do plano permanece ou pacote fora do plano mudou.':
    'The final state differs from the approved removals; a package in the plan remains or one outside it changed.',
  'Resultado desconhecido, sem retry': 'Unknown result, no retry',
  'O helper recusa execução como root': 'The helper refuses to run as root',
  'PackageKit retornou identidade inválida':
    'PackageKit returned an invalid identity',
  'Plano inteiro recusado: pacote protegido {name}':
    'Whole plan refused: protected package {name}',
  'Resposta de proprietário inválida': 'Invalid owner response',
  'Proprietários dos binários básicos indisponíveis':
    'Owners of the core binaries are unavailable',
  'protected.d inseguro ou inacessível':
    'protected.d is unsafe or inaccessible',
  'protected.d inacessível': 'protected.d is inaccessible',
  'Regra protected.d não suportada; plano bloqueado':
    'Unsupported protected.d rule; plan blocked',
  'Verifique se o serviço PackageKit e o barramento do sistema estão instalados e em execução; nenhum pacote foi removido.':
    'Check that the PackageKit service and the system bus are installed and running; no package was removed.',
  'PackageKit propôs ação diferente de remoção/instalado; plano inteiro recusado':
    'PackageKit proposed something other than removing an installed package; whole plan refused',
  'Identidade do pacote aprovado mudou; resultado desconhecido':
    'The identity of the approved package changed; unknown result',
  'PackageKit sinalizou mudança fora do plano aprovado; resultado desconhecido':
    'PackageKit reported a change outside the approved plan; unknown result',
  'PackageKit propôs ação diferente da remoção aprovada; resultado desconhecido':
    'PackageKit proposed something other than the approved removal; unknown result',
  'Verifique o serviço e o barramento do sistema; nenhum pacote foi removido.':
    'Check the service and the system bus; no package was removed.',
  'CreateTransaction inválido': 'Invalid CreateTransaction',
  'Simulação acima do limite': 'Simulation over the limit',
  'PackageKit retornou uma lista incompleta ou ambígua':
    'PackageKit returned an incomplete or ambiguous list',
  'PackageKit retornou lista inválida': 'PackageKit returned an invalid list',
  'PackageKit encerrou com resposta inválida; resultado desconhecido':
    'PackageKit ended with an invalid response; unknown result',
  'Estado PackageKit indisponível': 'PackageKit state unavailable',
  'PackageKit excedeu 90 s; resultado desconhecido, sem retry':
    'PackageKit took more than 90 s; unknown result, no retry',
  'Execução real exige snapshot instalado':
    'A real run requires an installed snapshot',
  'Helper expirou; resultado desconhecido, sem retry automático':
    'The helper timed out; unknown result, no automatic retry',
  'Resposta do helper acima do limite': 'Helper response over the limit',
  'Mensagem do helper não é UTF-8': 'The helper message is not UTF-8',
  'filho retido até Drop': 'child kept until Drop',
  'libflatpak indisponível; não é possível simular refs relacionados com segurança':
    'libflatpak unavailable; related refs cannot be simulated safely',
  'API libflatpak incompatível; desinstalação bloqueada':
    'Incompatible libflatpak API; uninstall blocked',
  'Metadado libflatpak ausente': 'libflatpak metadata missing',
  'Metadado libflatpak ambíguo': 'Ambiguous libflatpak metadata',
  'Objeto libflatpak indisponível': 'libflatpak object unavailable',
  'Ref Flatpak inválido': 'Invalid Flatpak ref',
  'Arch/branch Flatpak inválido': 'Invalid Flatpak arch/branch',
  'A transação inclui outro app ou runtime base; plano inteiro bloqueado':
    'The transaction includes another app or base runtime; whole plan blocked',
  'Transação Flatpak sem o aplicativo solicitado':
    'Flatpak transaction without the requested app',
  'A transação Flatpak mudou em ready-pre-auth; nada foi autorizado':
    'The Flatpak transaction changed at ready-pre-auth; nothing was authorized',
  'App Flatpak ausente ou múltiplas branches/arquiteturas; escolha não é inequívoca':
    'Flatpak app missing or with several branches/architectures; the choice is ambiguous',
  'libflatpak sem ready-pre-auth; simulação segura indisponível':
    'libflatpak without ready-pre-auth; safe simulation unavailable',
  'Sinal libflatpak inválido': 'Invalid libflatpak signal',
  'Transação Flatpak acima do limite': 'Flatpak transaction over the limit',
  'Operação Flatpak inesperada': 'Unexpected Flatpak operation',
  'Ref inválido': 'Invalid ref',
  'Commit instalado diverge da operação Flatpak resolvida':
    'The installed commit differs from the resolved Flatpak operation',
  'Não foi possível preparar a transação Flatpak':
    'Could not prepare the Flatpak transaction',
  'libflatpak não forneceu a lista completa antes de autorizar; remoção bloqueada':
    'libflatpak did not provide the full list before authorizing; removal blocked',
  'Flatpak não confirmou conclusão; consulte o inventário antes de repetir':
    'Flatpak did not confirm completion; check the inventory before repeating',
  'ID ou revisão Snap inválido': 'Invalid Snap ID or revision',
  'snapd não confirmou consulta completa':
    'snapd did not confirm a complete query',
  'Snap não ativo ou identidade ambígua':
    'Snap not active or ambiguous identity',
  'Tipo Snap protegido: somente app pode ser removido':
    'Protected Snap type: only apps can be removed',
  'Revisão Snap desconhecida': 'Unknown Snap revision',
  'Revisão Snap mudou desde o inventário':
    'The Snap revision changed since the inventory',
  'snapd não informou a base de todos os apps; dependentes desconhecidos, remoção bloqueada':
    'snapd did not report the base of every app; unknown dependents, removal blocked',
  'Snap é base de outro aplicativo; protegido':
    'This snap is the base of another app; protected',
  'Tipo de snap dependente desconhecido': 'Unknown type of dependent snap',
  'Conexões Snap incompletas; content providers desconhecidos':
    'Incomplete Snap connections; unknown content providers',
  'Snap fornece conteúdo para outro app; protegido':
    'This snap provides content to another app; protected',
  'snapd não iniciou a remoção; consulte o inventário':
    'snapd did not start the removal; check the inventory',
  'ID de transação snapd inválido': 'Invalid snapd transaction ID',
  'snapd não confirmou remoção completa':
    'snapd did not confirm a complete removal',
  'Timeout snapd; resultado desconhecido, sem retry':
    'snapd timeout; unknown result, no retry',
  'UTF-8 inválido': 'Invalid UTF-8',
  'Escape VDF inválido': 'Invalid VDF escape',
  'Controle VDF inválido': 'Invalid VDF control',
  'Muitos nós VDF': 'Too many VDF nodes',
  'Relatório resumido: {omitted_total} linhas de arquivo omitidas para caber no limite; falhas e itens preservados aparecem primeiro e os totais estão completos.':
    'Shortened report: {omitted_total} file lines omitted to fit the limit; failures and preserved items come first and the totals are complete.',
  'O registro da operação não está configurado.':
    'The operation log is not configured.',
  'O registro da operação não está utilizável: {e}':
    'The operation log is not usable: {e}',
  'A Lixeira não está configurada.': 'The Trash is not configured.',
  'A Lixeira não está utilizável: {e}': 'The Trash is not usable: {e}',
  'Arquivos movidos para a Lixeira continuam ocupando espaço.':
    'Files moved to the Trash still take up space.',
  'Variações observadas no volume não são ganho atribuído à limpeza.':
    'Changes observed on the volume are not a gain attributed to the cleanup.',
  'Variação observada no filesystem; arquivos abertos, CoW, snapshots e atividade externa podem adiar ou alterar a liberação.':
    'Observed filesystem change; open files, CoW, snapshots and external activity may delay or change the space released.',
  'Sem garantia de apagamento seguro.': 'Secure deletion is not guaranteed.',
  'Histórico local não configurado': 'Local history not configured',
  'Histórico local não salvo; nenhuma operação iniciada: {e}':
    'Local history not saved; no operation started: {e}',
  'Lixeira não configurada': 'Trash not configured',
  'Journal indisponível: {e}': 'Journal unavailable: {e}',
  'Cancelado antes do item': 'Canceled before this item',
  'A entrada da Lixeira não ficou vazia; o .trashinfo foi mantido.':
    'The Trash entry did not end up empty; its .trashinfo was kept.',
  'A marca de instalação completa não saiu; o restante da entrada foi mantido.':
    'The completion marker could not be removed; the rest of the entry was kept.',
  'A análise abriu este cache por dentro ou por um link.':
    'The analysis opened this cache from inside or through a link.',
  'Se ele estiver no local padrão, analise uma pasta acima dele para poder limpar.':
    'If it is in the default location, analyze a folder above it to be able to clean it.',
  'Journal indisponível; operação não iniciada: {e}':
    'Journal unavailable; operation not started: {e}',
  'Cancelado antes desta operação': 'Canceled before this operation',
  'Journal indisponível': 'Journal unavailable',
  'Resultado aplicado mas journal não sincronizado: {e}':
    'Result applied but the journal was not synced: {e}',
  'Conteúdo novo ou remanescente preservado em {}.':
    'New or remaining content preserved in {}.',
  'Refaça a análise.': 'Run the analysis again.',
  'Journal final não sincronizado: {e}': 'Final journal record not synced: {e}',
  'Histórico local não salvo: {e}': 'Local history not saved: {e}',
  'Verificação de remanescentes excedeu limite':
    'The check for remaining files exceeded its limit',
  'Cache alterado desde a análise; refaça o scan.':
    'The cache changed since the analysis; scan again.',
  'O manifesto contém um caminho fora do item aprovado.':
    'The manifest contains a path outside the approved item.',
  'Manifesto sobrepõe uma exclusão protegida':
    'The manifest overlaps a protected exclusion',
  'Locks relevantes mudaram; refaça a análise.':
    'Relevant locks changed; run the analysis again.',
  'Evidência desapareceu: {e}': 'Evidence disappeared: {e}',
  'Evidência recusada.': 'Evidence refused.',
  'Manifest, fonte ou lockfile mudou desde a análise; preserve o cache e analise novamente.':
    'A manifest, source or lockfile changed since the analysis; keep the cache and analyze again.',
  'Detector sem ação aprovada': 'Detector without an approved action',
  'Metadado Cargo não confere mais com o formato aprovado.':
    'The Cargo metadata no longer matches the approved format.',
  'Índice pytest ou marcadores mudaram desde a análise.':
    'The pytest index or its markers changed since the analysis.',
  'Área privada mudou; conteúdo preservado.':
    'The private area changed; content preserved.',
  'Área de recuperação preservada em {}: {e}':
    'Recovery area preserved in {}: {e}',
  'Pasta do cache foi substituída.': 'The cache folder was replaced.',
  'contagem de hardlink excedeu o limite': 'hardlink count exceeded the limit',
  'O arquivo continua na Lixeira: {}.': 'The file is still in the Trash: {}.',
  'O .trashinfo foi mantido.': 'Its .trashinfo was kept.',
  'A pasta da entrada da Lixeira foi mantida':
    'The folder of the Trash entry was kept',
  '{keep}: nome inválido.': '{keep}: invalid name.',
  '{keep}: ela mudou desde a análise.':
    '{keep}: it changed since the analysis.',
  '{keep}; ainda há conteúdo nela ({}).': '{keep}; it still has content ({}).',
  'Nome de arquivo inválido': 'Invalid file name',
  'Link mudou; preservado.': 'Link changed; preserved.',
  'Link removido sem seguir o alvo.':
    'Link removed without following its target.',
  'Lixeira indisponível': 'Trash unavailable',
  'Link movido à Lixeira sem seguir o alvo.':
    'Link moved to the Trash without following its target.',
  'Arquivo mudou, trocou de dono ou não é regular.':
    'The file changed, has another owner or is not a regular file.',
  'Credencial, chave privada ou leitura insegura; arquivo protegido.':
    'Credential, private key or unsafe read; file protected.',
  'Hardlink com elo fora do item; preservado.':
    'Hardlinked from outside this item; preserved.',
  'Formato, fonte ou permissões do cache mudaram; preservado.':
    'The cache format, source or permissions changed; preserved.',
  'Journal não sincronizado: {e}': 'Journal not synced: {e}',
  'Captura não sincronizada: {e}': 'Capture not synced: {e}',
  'Arquivo mudou durante captura; preservado.':
    'The file changed during capture; preserved.',
  'Arquivo alterado após a captura.': 'The file was changed after the capture.',
  '; metadata órfã: {e}': '; orphaned metadata: {e}',
  'Sincronização falhou; durabilidade após queda não confirmada: {e}':
    'Sync failed; durability after a power loss is not confirmed: {e}',
  'Não foi possível restaurar sem sobrescrever; recuperação necessária.':
    'It could not be restored without overwriting; recovery needed.',
  'Diretório de histórico excede 4.096 entradas; arquive arquivos manualmente.':
    'The history folder has more than 4,096 entries; archive files manually.',
  'Identificador de relatório inválido.': 'Invalid report identifier.',
  'JOURNAL_UNSAFE: journal não é um arquivo privado válido (regular, do usuário, modo 0600, sem links).':
    'JOURNAL_UNSAFE: the journal is not a valid private file (regular, owned by the user, mode 0600, no links).',
  'JOURNAL_BUDGET: leitura do histórico limitada; este journal ({}) não foi inspecionado nesta listagem.':
    'JOURNAL_BUDGET: history reading is limited; this journal ({}) was not inspected in this listing.',
  'UNKNOWN: registro de journal acima do limite; inspeção manual necessária.':
    'UNKNOWN: journal record over the limit; manual inspection needed.',
  'UNKNOWN: registros após encerramento do journal.':
    'UNKNOWN: records after the end of the journal.',
  'UNKNOWN: encerramento inválido.': 'UNKNOWN: invalid ending.',
  'UNKNOWN: versão de relatório desconhecida.':
    'UNKNOWN: unknown report version.',
  'UNKNOWN: fase de journal desconhecida.': 'UNKNOWN: unknown journal phase.',
  'UNKNOWN: execução sem encerramento confirmado; pode estar em andamento ou ter sido interrompida.':
    'UNKNOWN: run without a confirmed ending; it may still be running or may have been interrupted.',
  'Não repita a limpeza nem restaure automaticamente.':
    'Do not repeat the cleanup or restore automatically.',
  'Preserve o journal e confira os locais registrados (até 8): {}':
    'Keep the journal and check the recorded locations (up to 8): {}',
  'Relatório não é arquivo regular privado de link único.':
    'The report is not a private regular file with a single link.',
  'Relatório excede 8 MiB.': 'The report exceeds 8 MiB.',
  'Relatório inválido: {e}': 'Invalid report: {e}',
  'Versão de esquema não suportada: {}': 'Unsupported schema version: {}',
  'Arquivos demais para o registro de segurança de uma só limpeza.':
    'Too many files for the safety log of a single cleanup.',
  'Selecione menos itens por vez; se for um item só, use o comando da própria ferramenta.':
    "Select fewer items at a time; if it is a single item, use the tool's own command.",
  'Itens da Lixeira só saem com exclusão permanente; use --permanent.':
    'Trash items can only be removed permanently; use --permanent.',
  'Todos os arquivos do plano vão para a Lixeira e continuam ocupando espaço até você esvaziá-la.':
    'Every file in the plan goes to the Trash and keeps taking up space until you empty it.',
  'Todos os arquivos do plano serão apagados permanentemente, sem passar pela Lixeira.':
    'Every file in the plan will be deleted permanently, without going through the Trash.',
  'Não há garantia de apagamento seguro.': 'Secure deletion is not guaranteed.',
  'A análise está incompleta ou cancelada; faça uma nova análise.':
    'The analysis is incomplete or was canceled; run a new analysis.',
  'A análise contém identificadores repetidos.':
    'The analysis contains repeated identifiers.',
  'O plano excede o limite de 5.000 itens.':
    'The plan exceeds the limit of 5,000 items.',
  'O item não pertence à análise atual.':
    'The item does not belong to the current analysis.',
  'O item está protegido ou ainda não tem uma ação aprovada.':
    'The item is protected or has no approved action yet.',
  'A cobertura do item é incerta.': 'The coverage of the item is uncertain.',
  'O plano contém itens com cobertura sobreposta.':
    'The plan contains items that overlap.',
  'O manifesto do item está ausente.': 'The manifest of the item is missing.',
  'Namespaces de agentes são protegidos independentemente do tipo de escopo.':
    'Agent namespaces are protected regardless of the scope type.',
  'O manifesto do item está incompleto.':
    'The manifest of the item is incomplete.',
  'Plano excede 100.000 arquivos; reduza a seleção.':
    'The plan exceeds 100,000 files; reduce the selection.',
  'Evidência com caminho ambíguo.': 'Evidence with an ambiguous path.',
  'O caminho do item não pode ser representado sem ambiguidade.':
    'The path of the item cannot be represented without ambiguity.',
  'Exclusões do plano excedem 32 MiB':
    'The exclusions of the plan exceed 32 MiB',
  'Exclusão protegida fora do item': 'Protected exclusion outside the item',
  'Manifesto sobrepõe exclusão protegida':
    'The manifest overlaps a protected exclusion',
  'O manifesto contém um caminho fora do cache aprovado.':
    'The manifest contains a path outside the approved cache.',
  'Caminhos do plano excedem 32 MiB; reduza a seleção para manter relatório e journal limitados.':
    'The paths of the plan exceed 32 MiB; reduce the selection to keep the report and journal bounded.',
  'O manifesto contém um caminho não Unicode; item preservado.':
    'The manifest contains a non-Unicode path; item preserved.',
  'Locks mudaram desde o scan': 'Locks changed since the scan',
  'Selecione ao menos um item elegível.': 'Select at least one eligible item.',
  'Estimativa de bytes excede o limite.':
    'The byte estimate exceeds the limit.',
  'Estimativa de espaço excede o limite.':
    'The space estimate exceeds the limit.',
  'O plano expirou; faça uma nova análise.':
    'The plan expired; run a new analysis.',
  'O plano foi alterado; faça uma nova revisão.':
    'The plan was changed; review it again.',
  'O manifesto contém caminho relativo inválido.':
    'The manifest contains an invalid relative path.',
  'Não foi possível criar plano seguro: {error}':
    'Could not create a safe plan: {error}',
  "Armazenamento requer caminho absoluto sem '..'.":
    "The storage needs an absolute path without '..'.",
  'Armazenamento inacessível, links não permitidos: {e}':
    'Storage inaccessible, links are not allowed: {e}',
  'Ancestral do armazenamento é gravável por terceiros ou tem proprietário inesperado.':
    'A parent folder of the storage is writable by others or has an unexpected owner.',
  'Nenhuma permissão foi alterada.': 'No permission was changed.',
  'Armazenamento deve pertencer ao usuário, não pode ser gravável por outros e só aceita escrita de grupo quando o grupo é privado desse usuário.':
    'The storage must belong to the user, cannot be writable by others and only accepts group write when the group is private to that user.',
  'Permissões existentes não foram alteradas.':
    'Existing permissions were not changed.',
  '{variable}/HOME não disponível': '{variable}/HOME not available',
  'Relatório excede 8 MiB; execução marcada como incompleta e nenhum arquivo de relatório foi criado.':
    'The report exceeds 8 MiB; the run was marked incomplete and no report file was created.',
  'Destino sem diretório pai.': 'Destination without a parent folder.',
  'Nome de arquivo inválido.': 'Invalid file name.',
  'Exportação não substitui arquivos existentes; arquivo pendente {pending}: {e}':
    'The export does not replace existing files; pending file {pending}: {e}',
  'Lixeira mudou ou está em outro filesystem; nenhuma cópia ou exclusão alternativa será feita.':
    'The Trash changed or is on another filesystem; no alternative copy or deletion will be made.',
  'Subdiretório da Lixeira mudou.': 'The Trash subfolder changed.',
  'Falha ao sincronizar metadata da Lixeira: {e}; remoção da reserva: {cleanup:?}':
    'Failed to sync Trash metadata: {e}; reservation removal: {cleanup:?}',
  'Registro do journal excede 8 MiB; operações seguintes foram bloqueadas.':
    'The journal record exceeds 8 MiB; the following operations were blocked.',
  'Journal atingiu 64 MiB; operações seguintes foram bloqueadas.':
    'The journal reached 64 MiB; the following operations were blocked.',
  'Arquive o histórico local para liberar capacidade.':
    'Archive the local history to free capacity.',
  'O histórico de limpezas está cheio (até 200 arquivos ou 128 MiB).':
    'The cleanup history is full (up to 200 files or 128 MiB).',
  'Mova os relatórios antigos de ~/.local/state/inodune/reports para outra pasta e tente de novo; o Inodune não apaga nenhum deles sozinho.':
    'Move the old reports from ~/.local/state/inodune/reports to another folder and try again; Inodune never deletes any of them by itself.',
  'Pasta gravável por qualquer usuário no sistema; limpeza recusada sem alterar permissões.':
    'Folder writable by any user on the system; cleanup refused without changing permissions.',
  'Pasta gravável por outros membros do grupo; limpeza recusada sem alterar permissões.':
    'Folder writable by other group members; cleanup refused without changing permissions.',
  'Grupo da pasta não pôde ser confirmado como exclusivo do usuário; limpeza recusada sem alterar permissões.':
    "The folder's group could not be confirmed as private to the user; cleanup refused without changing permissions.",
  'Pasta pertence a outro usuário; limpeza recusada sem alterar permissões.':
    'The folder belongs to another user; cleanup refused without changing permissions.',
  'da pasta': 'of the folder',
  'do arquivo': 'of the file',
  '{kind} gravável por qualquer usuário no sistema':
    '{kind} writable by any user on the system',
  '{kind} gravável por outros membros do grupo':
    '{kind} writable by other group members',
  'Grupo {of_kind} não pôde ser confirmado como exclusivo do usuário':
    'The group {of_kind} could not be confirmed as private to the user',
  '{kind} pertence a outro usuário': '{kind} belongs to another user',
  '{what}: {}; limpeza recusada sem alterar permissões.':
    '{what}: {}; cleanup refused without changing permissions.',
  'Cargo pode regenerar esse metadado; uma recompilação pode ser necessária.':
    'Cargo can regenerate this metadata; a rebuild may be needed.',
  'Formato ou conteúdo não validado; preserve e revise manualmente.':
    'Format or content not validated; keep it and review it manually.',
  'Não pertence ao subconjunto reconhecido de metadados Cargo.':
    'It is not part of the recognized subset of Cargo metadata.',
  'Raiz do target sem Cargo.toml verificável; preserve.':
    'target root without a verifiable Cargo.toml; keep it.',
  'Folha ausente do inventário; preserve.':
    'File missing from the inventory; keep it.',
  'Identidade da folha ambígua no inventário; preserve.':
    'Ambiguous file identity in the inventory; keep it.',
  'Hardlink ou proprietário inesperado; preserve.':
    'Unexpected hardlink or owner; keep it.',
  'Hash pareado do fingerprint ausente do inventário; preserve.':
    'The paired fingerprint hash is missing from the inventory; keep it.',
  'Identidade do hash pareado é ambígua; preserve.':
    'The identity of the paired hash is ambiguous; keep it.',
  'Formato Cargo ou identidade atual não validado; preserve.':
    'Cargo format or current identity not validated; keep it.',
  'Par JSON de fingerprint Cargo confirmado em target padrão de projeto Rust; somente o JSON é elegível.':
    'Cargo fingerprint JSON pair confirmed in the standard target of a Rust project; only the JSON is eligible.',
  'Cargo Book: target/{debug,release}/.fingerprint armazena fingerprints de unidades de build.':
    'Cargo Book: target/{debug,release}/.fingerprint stores the fingerprints of build units.',
  'Cargo rustdoc: o JSON detalhado serve para explicar por que um fingerprint está sujo.':
    'Cargo rustdoc: the detailed JSON explains why a fingerprint is dirty.',
  'Não pertence ao layout padrão reconhecido de pytest.':
    'It is not part of the recognized standard pytest layout.',
  'Índice ausente do inventário; preserve.':
    'Index missing from the inventory; keep it.',
  'Identidade ambígua, hardlink ou proprietário inesperado; preserve.':
    'Ambiguous identity, unexpected hardlink or owner; keep it.',
  'Marcadores oficiais do cache pytest não conferem; preserve.':
    'The official pytest cache markers do not match; keep it.',
  'Testemunha pytest ausente, duplicada ou alterada; preserve.':
    'pytest witness missing, duplicated or changed; keep it.',
  'Schema do índice pytest ou identidade atual não validado; preserve.':
    'pytest index schema or current identity not validated; keep it.',
  'Índice de ordem do pytest validado.': 'pytest order index validated.',
  'A limpeza remove somente a lista conhecida de testes vistos; a opção --new-first perde a ordem anterior até o próximo teste.':
    'The cleanup only removes the known list of seen tests; --new-first loses the previous order until the next test run.',
  'O pytest recria este índice ao executar a suíte; --new-first deixa de distinguir testes novos até então.':
    'pytest rebuilds this index when it runs the suite; until then --new-first cannot tell which tests are new.',
  'Área do pytest contém estado de sessão ou de plugin; preserve formatos não verificados.':
    'The pytest area contains session or plugin state; keep unverified formats.',
  'A ferramenta recria o cache; pode exigir download/recompilação.':
    'The tool recreates the cache; it may need to download or rebuild.',
  'Custo não medido; revisão necessária.': 'Cost not measured; review needed.',
  'Bytecode recriado ao importar o módulo.':
    'Bytecode is recreated when the module is imported.',
  'Não há reconstrução.': 'This cannot be rebuilt.',
  'Confira o resumo antes de confirmar.':
    'Check the summary before confirming.',
  'Cargo regenera metadados; uma recompilação pode ser necessária.':
    'Cargo regenerates the metadata; a rebuild may be needed.',
  'Reinstalação pelo Terraform, conforme lockfile preservado; sem estimativa de tempo/rede.':
    'Terraform reinstalls it from the preserved lockfile; no time or network estimate.',
  'Equivalente oficial: cargo clean (apenas informativo).':
    'Official equivalent: cargo clean (for information only).',
  'Equivalente oficial: pip cache purge (apenas informativo).':
    'Official equivalent: pip cache purge (for information only).',
  'Equivalente oficial: npm cache clean --force (apenas informativo).':
    'Official equivalent: npm cache clean --force (for information only).',
  'O Cargo baixa as crates de novo quando precisar; sem rede, o build falha até lá.':
    'Cargo downloads the crates again when it needs them; without a network, builds fail until then.',
  'O Cargo extrai o código de novo a partir de registry/cache ou de um novo download.':
    'Cargo extracts the code again from registry/cache or from a new download.',
  'Equivalente oficial: go clean -cache (apenas informativo).':
    'Official equivalent: go clean -cache (for information only).',
  'O próximo build recompila tudo.': 'The next build recompiles everything.',
  'Equivalente oficial: yarn cache clean (apenas informativo).':
    'Official equivalent: yarn cache clean (for information only).',
  'O Yarn baixa os pacotes de novo.': 'Yarn downloads the packages again.',
  'Equivalente oficial: composer clear-cache (apenas informativo).':
    'Official equivalent: composer clear-cache (for information only).',
  'Baixe de novo com npx playwright install.':
    'Download them again with npx playwright install.',
  'Equivalente oficial: npx playwright uninstall --all (apenas informativo).':
    'Official equivalent: npx playwright uninstall --all (for information only).',
  'O Firefox baixa as páginas de novo ao navegar.':
    'Firefox downloads the pages again as you browse.',
  'O navegador baixa as páginas de novo ao navegar.':
    'The browser downloads the pages again as you browse.',
  'Equivalente oficial: mvn clean (apenas informativo).':
    'Official equivalent: mvn clean (for information only).',
  'Equivalente oficial: gradle clean (apenas informativo).':
    'Official equivalent: gradle clean (for information only).',
  'O Gradle limpa entradas antigas sozinho; a retenção é configurável no Gradle.':
    'Gradle removes old entries by itself; retention can be configured in Gradle.',
  'Artefatos instalados só nesta máquina não podem ser baixados de novo.':
    'Artifacts installed only on this machine cannot be downloaded again.',
  'Use o comando oficial: hf cache ls para escolher e hf cache rm para apagar.':
    'Use the official command: hf cache ls to choose and hf cache rm to delete.',
  'Use Invalidate Caches na IDE; ela pergunta antes de apagar o Local History.':
    'Use Invalidate Caches in the IDE; it asks before deleting the Local History.',
  'Páginas e imagens guardadas pelo navegador.':
    'Pages and images stored by the browser.',
  'Feche o navegador antes de limpar; senhas, histórico e cookies ficam em outra pasta.':
    'Close the browser before cleaning; passwords, history and cookies are in another folder.',
  'Pacotes .crate baixados do registro, na pasta padrão do Cargo.':
    '.crate packages downloaded from the registry, in the default Cargo folder.',
  'Programas instalados e credenciais do Cargo ficam em outras pastas.':
    'Installed programs and Cargo credentials are in other folders.',
  'Código extraído das crates': 'Extracted crate source',
  'Código das dependências extraído pelo Cargo, na pasta padrão.':
    'Dependency source code extracted by Cargo, in the default folder.',
  'Edições feitas à mão nesta pasta seriam perdidas.':
    'Edits made by hand in this folder would be lost.',
  'Casos encontrados por fuzzing do Go: não são recriados por um build.':
    'Cases found by Go fuzzing: a build does not recreate them.',
  'Cache de build do Go': 'Go build cache',
  'Resultados de compilação e de testes do Go, na pasta padrão.':
    'Go build and test results, in the default folder.',
  'Cache do Yarn': 'Yarn cache',
  'Pacotes baixados pelo Yarn clássico, na pasta padrão.':
    'Packages downloaded by classic Yarn, in the default folder.',
  'Cache do Composer': 'Composer cache',
  'Pacotes PHP baixados pelo Composer, na pasta padrão.':
    'PHP packages downloaded by Composer, in the default folder.',
  'Sem a marca de instalação do Playwright: pode ser um perfil com login ou um registro interno.':
    'No Playwright installation marker: it may be a profile with a login or an internal record.',
  'Navegadores do Playwright': 'Playwright browsers',
  'Navegadores baixados para testes.': 'Browsers downloaded for tests.',
  'Sem eles, os testes falham até um novo download de centenas de MB.':
    'Without them, tests fail until a new download of hundreds of MB.',
  'Cache do Firefox': 'Firefox cache',
  'Cache do Chrome': 'Chrome cache',
  'Cache do Chromium': 'Chromium cache',
  'Cache do uv': 'uv cache',
  'O uv documenta que nunca é seguro alterar este cache por fora.':
    'The uv documentation says it is never safe to change this cache from outside.',
  'Só o tamanho é mostrado.': 'Only the size is shown.',
  'Módulos do Go': 'Go modules',
  'O Go mantém estes arquivos somente leitura e tem comando próprio para apagá-los.':
    'Go keeps these files read-only and has its own command to delete them.',
  'Store do pnpm': 'pnpm store',
  'Os projetos usam estes mesmos arquivos por hardlink; apagar aqui pode não liberar espaço.':
    'Projects use these same files through hardlinks; deleting them here may not free any space.',
  'Cache do Bun': 'Bun cache',
  'Caches do Gradle': 'Gradle caches',
  'O Gradle controla estes caches com índices e travas próprios.':
    'Gradle manages these caches with its own indexes and locks.',
  'Repositório local do Maven': 'Maven local repository',
  'Pode conter artefatos instalados só nesta máquina e ainda não publicados.':
    'It may contain artifacts installed only on this machine and not published yet.',
  'Ambientes do pre-commit': 'pre-commit environments',
  'O pre-commit controla estes ambientes em um banco próprio.':
    'pre-commit tracks these environments in its own database.',
  'Modelos do Hugging Face': 'Hugging Face models',
  'Modelos e datasets baixados.': 'Downloaded models and datasets.',
  'Um repositório pode ter saído do ar ou exigir acesso; escolha um a um com o comando oficial.':
    'A repository may be offline or require access; choose one by one with the official command.',
  'Dados das IDEs JetBrains': 'JetBrains IDE data',
  'Esta pasta também guarda o Local History, que pode ser a única cópia de um código.':
    'This folder also holds the Local History, which may be the only copy of some code.',
  'Inicie o Inodune com seu usuário comum, sem root.':
    'Start Inodune as your regular user, not as root.',
  'HOME ausente ou inválida': 'HOME missing or invalid',
  'Não foi possível ler mountinfo: {e}': 'Could not read mountinfo: {e}',
  'Mountinfo excede o limite de 8 MiB.': 'mountinfo exceeds the 8 MiB limit.',
  'HOME inválida': 'Invalid HOME',
  'Home em filesystem de rede ou não reconhecido; conteúdo não examinado.':
    'Home is on a network or unrecognized filesystem; content not examined.',
  'Mais de 4096 mounts; cobertura limitada.':
    'More than 4096 mounts; limited coverage.',
  'Registro mountinfo inválido; cobertura parcial.':
    'Invalid mountinfo record; partial coverage.',
  'Filesystem raiz de rede ou não reconhecido; conteúdo não examinado.':
    'The root filesystem is on the network or not recognized; content not examined.',
  'Filesystem de rede, virtual ou não reconhecido: protegido e não analisado.':
    'Network, virtual or unrecognized filesystem: protected and not analyzed.',
  'Limite de raízes atingido; restante não analisado.':
    'Root limit reached; the rest was not analyzed.',
  'Home não pode ser aprovada: {e}': 'Home cannot be approved: {e}',
  'Volume protegido ou inacessível: {e}':
    'Volume protected or inaccessible: {e}',
  'Raiz estrutural não enumerável: {e}':
    'Structural root cannot be listed: {e}',
  'Diretório de outro usuário ou identidade incerta; protegido.':
    'Folder of another user or uncertain identity; protected.',
  'Área do sistema protegida; conteúdo não examinado.':
    'Protected system area; content not examined.',
  'Diretório de outro usuário; protegido e não examinado.':
    'Folder of another user; protected and not examined.',
  'Diretório protegido ou inacessível: {e}':
    'Folder protected or inaccessible: {e}',
  'Entrada em outro sistema de arquivos (ponto de montagem); não examinada.':
    'Entry on another filesystem (mount point); not examined.',
  'Entrada não examinada: {}.': 'Entry not examined: {}.',
  'Inspeção cancelada.': 'Inspection canceled.',
  'Escopo ou caminho relativo não permitido.':
    'Scope or relative path not allowed.',
  'Namespace de agentes protegido; somente metadados serão inventariados.':
    'Protected agent namespace; only metadata is inventoried.',
  'Escopo tem exclusões; Git externo não é executado para preservar o limite de leitura.':
    'The scope has exclusions; external Git is not run, to respect the read boundary.',
  'Caminho do repositório contém bytes inválidos para o formato de evidência.':
    'The repository path contains bytes that the evidence format does not accept.',
  'Raiz aprovada indisponível: {error}': 'Approved root unavailable: {error}',
  'Diretório do repositório inválido ou inacessível.':
    'Repository folder invalid or inaccessible.',
  'Metadados Git contêm links, mounts ou estruturas incertas.':
    'The Git metadata contains links, mounts or uncertain structures.',
  'Saída Git de worktrees inválida ou acima do limite.':
    'Git worktree output invalid or over the limit.',
  'Inspeção cancelada antes do próximo worktree.':
    'Inspection canceled before the next worktree.',
  'Inspeção excedeu o limite total de tempo.':
    'The inspection exceeded its total time limit.',
  'Caminho contém bytes inválidos para o formato de evidência.':
    'The path contains bytes that the evidence format does not accept.',
  'Worktree principal sempre protegida.':
    'The main worktree is always protected.',
  'Worktree registrada fora da raiz aprovada.':
    'Worktree registered outside the approved root.',
  'Caminho registrado inválido.': 'Invalid registered path.',
  'Worktree ausente, montada ou não validável sob a raiz.':
    'Worktree missing, mounted or impossible to validate under the root.',
  'Metadados da worktree contêm links ou estado externo/incerto.':
    'The worktree metadata contains links or external/uncertain state.',
  'Submódulos não foram inspecionados; estado interno desconhecido.':
    'Submodules were not inspected; internal state unknown.',
  'Estado de submódulos incerto: {reason}':
    'Uncertain submodule state: {reason}',
  'Consulta de status exclui namespaces protegidos de agentes; não comprova a árvore inteira.':
    'The status query leaves out protected agent namespaces; it does not prove the whole tree.',
  'Branch ou cabeçalho de status ausente.': 'Branch or status header missing.',
  'Branch sem upstream conhecido.': 'Branch without a known upstream.',
  'Commits locais ainda não publicados no upstream.':
    'Local commits not yet pushed to the upstream.',
  'Estado remoto não consultado; upstream local não comprova publicação atual.':
    'Remote state not queried; the local upstream does not prove the current remote state.',
  'Worktree contém alterações locais.': 'The worktree has local changes.',
  'Worktree contém arquivos não rastreados.':
    'The worktree has untracked files.',
  'Worktree contém arquivos ignorados.': 'The worktree has ignored files.',
  'Nenhuma worktree pôde ser validada.': 'No worktree could be validated.',
  '.gitmodules não validável: {error}':
    '.gitmodules could not be validated: {error}',
  'Entrada do index sem separador': 'Index entry without a separator',
  'Modo do index ausente': 'Index mode missing',
  'Objeto do index ausente': 'Index object missing',
  'Stage do index ausente': 'Index stage missing',
  'Entrada do index malformada': 'Malformed index entry',
  'Modo do index desconhecido': 'Unknown index mode',
  'Há um mount abaixo da raiz aprovada; sandbox recusada.':
    'There is a mount below the approved root; sandbox refused.',
  'Bubblewrap ou Git confiável indisponível.':
    'Trusted Bubblewrap or Git unavailable.',
  'Sandbox somente leitura do Git (bubblewrap) indisponível neste ambiente, por exemplo em contêiner sem permissão para montar /proc; repositório preservado sem inspeção.':
    'The read-only Git sandbox (bubblewrap) is unavailable in this environment, for example in a container without permission to mount /proc; repository preserved without inspection.',
  'Detalhe: {}': 'Detail: {}',
  'Git terminou com erro (código {code}) sem diagnóstico; repositório preservado.':
    'Git ended with an error (code {code}) and no diagnostic; repository preserved.',
  'Git terminou com erro (código {code}): {first}.':
    'Git ended with an error (code {code}): {first}.',
  'Repositório preservado.': 'Repository preserved.',
  'Não foi possível duplicar o descritor aprovado: {e}':
    'Could not duplicate the approved descriptor: {e}',
  'Sandbox Git indisponível: {e}': 'Git sandbox unavailable: {e}',
  'stdout Git indisponível': 'Git stdout unavailable',
  'stderr Git indisponível': 'Git stderr unavailable',
  'Saída Git excedeu o limite.': 'The Git output exceeded the limit.',
  'Leitura da saída Git falhou': 'Reading the Git output failed',
  'Leitura do erro Git falhou': 'Reading the Git error output failed',
  'Git emitiu diagnóstico; estado é incerto.':
    'Git printed a diagnostic; the state is uncertain.',
  'Não foi possível acompanhar Git: {error}': 'Could not follow Git: {error}',
  'Cabeçalho status inesperado': 'Unexpected status header',
  'Branch ausente ou duplicada': 'Branch missing or duplicated',
  'Branch inválida': 'Invalid branch',
  'Upstream ausente ou duplicado': 'Upstream missing or duplicated',
  'Upstream inválido': 'Invalid upstream',
  'Ahead inválido': 'Invalid ahead count',
  'Behind inválido': 'Invalid behind count',
  'branch.ab inválido': 'Invalid branch.ab',
  'Cabeçalho status desconhecido': 'Unknown status header',
  'Cabeçalho status incompleto': 'Incomplete status header',
  'Não foi possível aprovar a pasta: {}.': 'Could not approve the folder: {}.',
  'operação não permitida': 'operation not permitted',
  'arquivo ou pasta não existe mais': 'file or folder no longer exists',
  'operação interrompida': 'operation interrupted',
  'erro de leitura no disco': 'disk read error',
  'dispositivo ou endereço inexistente': 'no such device or address',
  'descritor de arquivo inválido': 'invalid file descriptor',
  'recurso temporariamente indisponível': 'resource temporarily unavailable',
  'memória insuficiente': 'out of memory',
  'permissão negada': 'permission denied',
  'o destino já existe': 'the destination already exists',
  'está em outro sistema de arquivos (ponto de montagem ou volume diferente)':
    'it is on another filesystem (mount point or different volume)',
  'dispositivo não suportado': 'device not supported',
  'um arquivo está onde se esperava uma pasta':
    'a file is where a folder was expected',
  'uma pasta está onde se esperava um arquivo':
    'a folder is where a file was expected',
  'argumento inválido': 'invalid argument',
  'arquivos abertos em excesso': 'too many open files',
  'arquivo em uso': 'file in use',
  'arquivo grande demais': 'file too large',
  'sem espaço no dispositivo': 'no space left on the device',
  'sistema de arquivos somente leitura': 'read-only filesystem',
  'links em excesso': 'too many links',
  'nome de arquivo longo demais': 'file name too long',
  'a pasta não está vazia': 'the folder is not empty',
  'links simbólicos em excesso': 'too many symbolic links',
  'valor grande demais para o tipo de dado':
    'value too large for its data type',
  'operação não suportada': 'operation not supported',
  'tempo de espera esgotado': 'timed out',
  'arquivo de rede desatualizado': 'stale network file',
  'erro de E/S remota': 'remote I/O error',
  'cota de disco excedida': 'disk quota exceeded',
  '1 item protegido (arquivo ou diretório)':
    '1 protected item (file or folder)',
  '{count} itens protegidos (arquivos ou diretórios)':
    '{count} protected items (files or folders)',
  'Caminho da raiz contém bytes ou controles ambíguos; protegido.':
    'The root path contains ambiguous bytes or control characters; protected.',
  'A pasta não corresponde a XDG_CACHE_HOME/thumbnails.':
    'The folder does not match XDG_CACHE_HOME/thumbnails.',
  'Use inventário protegido para localizações não confirmadas.':
    'Use the protected inventory for unconfirmed locations.',
  "Escolha um caminho absoluto sem '..'.":
    "Choose an absolute path without '..'.",
  'Filesystem virtual não permitido.': 'Virtual filesystem not allowed.',
  'Limite de 128 exclusões e 4.096 bytes por caminho.':
    'Limit of 128 exclusions and 4,096 bytes per path.',
  "Exclusão inválida: use um caminho relativo sem '..' ou caracteres de controle.":
    "Invalid exclusion: use a relative path without '..' or control characters.",
  'Exclusão inválida.': 'Invalid exclusion.',
  'A pasta aprovada mudou; selecione-a novamente.':
    'The approved folder changed; select it again.',
  'Saída de build do Maven': 'Maven build output',
  'target junto de pom.xml; pode conter pacotes finais e exige revisão.':
    'target next to pom.xml; it may contain final packages and needs review.',
  'Saída de build do Gradle': 'Gradle build output',
  'build junto de build.gradle; pode conter pacotes finais e exige revisão.':
    'build next to build.gradle; it may contain final packages and needs review.',
  'Descobrindo itens conhecidos': 'Finding known items',
  'Caminho excluído por política do escopo; conteúdo não acessado.':
    'Path excluded by the scope policy; content not accessed.',
  'Diretório excede o limite de memória; preservado.':
    'The folder exceeds the memory limit; preserved.',
  'Outro proprietário; preservado.': 'Another owner; preserved.',
  'Limite de profundidade; cobertura incompleta.':
    'Depth limit; incomplete coverage.',
  'credencial ou estado protegido': 'credential or protected state',
  'assinatura de chave privada ou leitura insegura':
    'private key signature or unsafe read',
  'Manifesto excede limite; item preservado.':
    'The manifest exceeds the limit; item preserved.',
  'mais de 100.000 arquivos': 'more than 100,000 files',
  'Arquivo especial preservado; conteúdo não seguido.':
    'Special file preserved; content not followed.',
  'Hardlink com elo fora deste item; preservado.':
    'Hardlinked from outside this item; preserved.',
  'Conteúdo preservado': 'Preserved content',
  'Credencial / diretório preservado': 'Preserved credential / folder',
  'Arquivo avulso: fica fora da limpeza.':
    'Loose file: left out of the cleanup.',
  '{} fora da limpeza; somente o manifesto seguro vai para a Lixeira com revisão.':
    '{} left out of the cleanup; only the safe manifest goes to the Trash after review.',
  'Nada a limpar: restam só pastas vazias.':
    'Nothing to clean: only empty folders are left.',
  'Nada a limpar: resta 1 item protegido, que fica no lugar.':
    'Nothing to clean: 1 protected item is left and stays in place.',
  'Nada a limpar: restam {} itens protegidos, que ficam no lugar.':
    'Nothing to clean: {} protected items are left and stay in place.',
  'Cobertura incompleta: protegido.': 'Incomplete coverage: protected.',
  'Cobertura incompleta ({}): protegido.':
    'Incomplete coverage ({}): protected.',
  'Somente os arquivos revisados do manifesto vão para a Lixeira; exclusões protegidas permanecem no lugar.':
    'Only the reviewed files in the manifest go to the Trash; protected exclusions stay in place.',
  'Exclusão permanente exige escolha explícita.':
    'Permanent deletion requires an explicit choice.',
  'O aplicativo recriará o cache; a primeira abertura pode ser mais lenta.':
    'The application recreates the cache; the first launch may be slower.',
  'Pode exigir reconstrução ou novo download.':
    'It may need a rebuild or a new download.',
  'Só vai para a Lixeira se você marcar este item e confirmar o plano.':
    'It only goes to the Trash if you select this item and confirm the plan.',
  'Pode conter dados de trabalho ou exigir reconstrução/download.':
    'It may contain work data or need a rebuild or download.',
  'Inventário não autoriza remoção.':
    'The inventory does not authorize removal.',
  'Credenciais e diretórios excluídos permanecem no lugar; a raiz do cache nunca é removida inteira.':
    'Credentials and excluded folders stay in place; the cache root is never removed as a whole.',
  'Código, estado, configuração, credenciais, sessões e memória nunca entram em remoção genérica.':
    'Code, state, configuration, credentials, sessions and memory are never part of a generic removal.',
  'mtime Unix {} (metadado; não comprova desuso)':
    'mtime Unix {} (metadata; does not prove it is unused)',
  'O Inodune não apaga este item; a própria ferramenta sabe o que pode sair.':
    'Inodune does not delete this item; its own tool knows what can go.',
  'Todo o conteúdo permanece no lugar.': 'All the content stays in place.',
  'Metadado de fingerprint Cargo': 'Cargo fingerprint metadata',
  'Somente JSON diagnóstico Cargo reconhecido; revisão individual.':
    'Only recognized Cargo diagnostic JSON; reviewed one by one.',
  'A próxima inicialização Terraform poderá precisar baixar o provider novamente.':
    'The next Terraform init may need to download the provider again.',
  'Não executamos terraform init.': 'We do not run terraform init.',
  'Cargo pode reconstruir artefatos ao perder o metadado de fingerprint; custo não medido.':
    'Cargo may rebuild artifacts without the fingerprint metadata; cost not measured.',
  'Pastas, manifests, lockfiles, scripts, estado, configuração e conteúdo desconhecido permanecem.':
    'Folders, manifests, lockfiles, scripts, state, configuration and unknown content stay in place.',
  'Revisão por item; idade não comprova desuso.':
    'Reviewed item by item; age does not prove it is unused.',
  'Conteúdo remanescente protegido; pacotes aparecem separadamente, sem dupla contagem.':
    'Remaining content is protected; packages are listed separately, without double counting.',
  'Artefatos Cargo recriáveis; metadados particionados aparecem separadamente.':
    'Cargo artifacts can be recreated; split metadata is listed separately.',
  'Validando índice de testes pytest': 'Validating the pytest test index',
  'Metadado mantido entre sessões; não comprova desuso.':
    'Metadata kept between sessions; does not prove it is unused.',
  'Cache pytest protegido; índice --new-first verificado aparece à parte.':
    'Protected pytest cache; the verified --new-first index is listed separately.',
  'Histórico de falhas, estado de plugins e demais dados continuam protegidos.':
    'Failure history, plugin state and other data stay protected.',
  'Verificando worktrees Git em sandbox somente leitura':
    'Checking Git worktrees in a read-only sandbox',
  'Worktree / repositório Git': 'Git worktree / repository',
  'Atividade e publicação remota atuais não comprovadas.':
    'Current activity and remote publication are not proven.',
  'Worktree preservada.': 'Worktree preserved.',
  'Remoção Git opcional permanece indisponível quando atividade/publicação são incertas.':
    'The optional Git removal stays unavailable while activity or publication is uncertain.',
  'Commits locais, conteúdo ignorado e sessões não têm garantia de recriação.':
    'Local commits, ignored content and sessions are not guaranteed to be recoverable.',
  'Somente refs locais; não há fetch, inferência por idade nem teste sobre repositório do usuário.':
    "Local refs only; there is no fetch, no inference from age and no test on the user's repository.",
  'Item protegido na Lixeira': 'Protected item in the Trash',
  'Credencial, .env, tfstate ou tfvars na Lixeira; somente análise.':
    'Credential, .env, tfstate or tfvars in the Trash; analysis only.',
  'Este arquivo permanece.': 'This file stays.',
  'O restante da entrada pode ser esvaziado.':
    'The rest of the entry can be emptied.',
  'Restaure manualmente se ainda precisar do arquivo.':
    'Restore it manually if you still need the file.',
  'Credenciais, estado Terraform e arquivos de outro dono.':
    'Credentials, Terraform state and files of another owner.',
  'Metadado; não comprova desuso.': 'Metadata; does not prove it is unused.',
  'Entrada da Lixeira do próprio usuário.': "Entry in the user's own Trash.",
  'Esvaziar apaga direto; credenciais e tfstate ficam de fora.':
    'Emptying deletes directly; credentials and tfstate are left out.',
  'A exclusão da Lixeira é permanente e libera espaço.':
    'Deleting from the Trash is permanent and frees space.',
  'Credenciais, .env, tfstate, tfvars e itens de outro dono.':
    'Credentials, .env, tfstate, tfvars and items of another owner.',
  'A entrada inteira permanece, inclusive o .trashinfo correspondente.':
    'The whole entry stays, including its .trashinfo.',
  'Restaure manualmente se ainda precisar do conteúdo.':
    'Restore it manually if you still need the content.',
  'Sessões, repositórios Git, credenciais e o .trashinfo.':
    'Sessions, Git repositories, credentials and the .trashinfo.',
  'Hardlink com elo fora da Lixeira; preservado.':
    'Hardlinked from outside the Trash; preserved.',
  'Outro proprietário na Lixeira; preservado.':
    'Another owner in the Trash; preserved.',
  'Hardlinks em excesso na Lixeira; preservado.':
    'Too many hardlinks in the Trash; preserved.',
  'Entrada da Lixeira excede o manifesto.':
    'The Trash entry exceeds the manifest.',
  'Escopo excluído por política; conteúdo não acessado.':
    'Scope excluded by policy; content not accessed.',
  'Escopo de conteúdo não regenerável; apenas metadados e tamanhos são inventariados.':
    'Scope with content that cannot be regenerated; only metadata and sizes are inventoried.',
  'Limite de profundidade.': 'Depth limit.',
  'Link preservado; alvo não acessado.': 'Link preserved; target not accessed.',
  'Estado / configuração protegida': 'Protected state / configuration',
  'Estado, locks, credenciais ou instruções não são cache.':
    'State, locks, credentials or instructions are not a cache.',
  'Credenciais / estado protegido': 'Protected credentials / state',
  'Diretório de credenciais ou estado protegido; nenhuma limpeza autorizada.':
    'Protected credentials or state folder; no cleanup authorized.',
  'Dependências Node': 'Node dependencies',
  'node_modules recriável pelo gerenciador do projeto.':
    "node_modules can be recreated by the project's package manager.",
  'Fora da limpeza de 1 clique.': 'Left out of the one-click cleanup.',
  'Área de recuperação protegida': 'Protected recovery area',
  'Operação anterior pode ter preservado arquivos; recuperação manual, nunca limpeza genérica.':
    'An earlier operation may have preserved files here; recover them manually, never with a generic cleanup.',
  'Sessões e memória de agentes': 'Agent sessions and memory',
  'Localização de ferramenta de agentes: todo conteúdo é protegido.':
    'Agent tool location: all content is protected.',
  'Cache recriável em localização reconhecida; exige revisão e confirmação.':
    'Recreatable cache in a recognized location; needs review and confirmation.',
  'Uso não detectado.': 'Usage not detected.',
  'Cache __pycache__ junto de módulo Python; formato será revalidado antes de qualquer ação.':
    '__pycache__ next to a Python module; its format is checked again before any action.',
  'Nome de cache sem módulo Python correspondente: inventário protegido.':
    'Cache name without a matching Python module: protected inventory.',
  'Cache pytest protegido': 'Protected pytest cache',
  'Estado de plugins e histórico de testes são preservados; apenas o índice conhecido de --new-first pode ser revisado separadamente.':
    'Plugin state and test history are preserved; only the known --new-first index can be reviewed separately.',
  'Cache de ferramenta Python': 'Python tool cache',
  'Cache recriável de ferramenta Python; exige revisão.':
    'Recreatable Python tool cache; needs review.',
  'target junto de Cargo.toml; pode conter binários finais e exige revisão.':
    'target next to Cargo.toml; it may contain final binaries and needs review.',
  'Inventário Terraform; uso, links e backend não autorizam remoção.':
    'Terraform inventory; usage, links and backend do not authorize removal.',
  'Entrada da Lixeira com sessão de agente, repositório Git ou credencial; somente análise.':
    'Trash entry with an agent session, Git repository or credential; analysis only.',
  'Sem registro de origem válido na Lixeira; só análise.':
    'No valid origin record in the Trash; analysis only.',
  'Veio de uma pasta sensível (chaves, credenciais ou perfil); só análise.':
    'It came from a sensitive folder (keys, credentials or profile); analysis only.',
  'Limites de scan fora do orçamento seguro.':
    'Scan limits are outside the safe budget.',
  'Escopos sobrepostos; escolha uma única root para cada árvore.':
    'Overlapping scopes; choose a single root for each tree.',
  'Limite de entradas/candidatos alcançado.': 'Entry/candidate limit reached.',
  'Diretório relevante inacessível ou symlink':
    'Relevant folder inaccessible or a symlink',
  'Enumeração incompleta': 'Incomplete listing',
  'Nome ambíguo': 'Ambiguous name',
  'Enumeração acima do limite': 'Listing over the limit',
  'symlink em lock relevante; todas as versões protegidas':
    'symlink in a relevant lock; every version is protected',
  'Lock relevante inacessível': 'Relevant lock inaccessible',
  'Metadados do lock indisponíveis': 'Lock metadata unavailable',
  'Lock relevante inseguro ou acima do limite':
    'Relevant lock unsafe or over the limit',
  'Lock ilegível': 'Unreadable lock',
  'Lock indisponível': 'Lock unavailable',
  'Lock não é UTF-8': 'The lock is not UTF-8',
  'Layout de provider desconhecido': 'Unknown provider layout',
  'Layout de pacote incompleto ou desconhecido':
    'Incomplete or unknown package layout',
  'symlink ou arquivo inacessível': 'symlink or inaccessible file',
  'Metadados indisponíveis': 'Metadata unavailable',
  'Provider acima do limite de 2 GiB por arquivo':
    'Provider over the limit of 2 GiB per file',
  'Pacote acima do limite de 4 GiB': 'Package over the 4 GiB limit',
  'Arquivo alterado, hardlink, permissões ou dono inseguros':
    'Changed file, hardlink, or unsafe permissions or owner',
  'Ancestral inacessível ou symlink': 'Parent folder inaccessible or a symlink',
  'Ancestral indisponível': 'Parent folder unavailable',
  'Ambientes indisponíveis': 'Environments unavailable',
  'Ambiente relevante inacessível ou symlink':
    'Relevant environment inaccessible or a symlink',
  'Ambiente indisponível': 'Environment unavailable',
  'Ambientes relevantes inacessíveis ou symlink':
    'Relevant environments inaccessible or symlinks',
  'sem lock relevante dentro da raiz Git/análise':
    'no relevant lock inside the Git/analysis root',
  'Versão referenciada por lock; o Terraform volta a baixá-la no init.':
    'Version referenced by a lock; Terraform downloads it again on init.',
  'Estado e locks são preservados.': 'State and locks are preserved.',
  'Versão não referenciada pelos locks relevantes; hash somente ao preparar o plano':
    'Version not referenced by the relevant locks; hashed only when the plan is prepared',
  'Provider inacessível': 'Provider inaccessible',
  'Provider mudou': 'The provider changed',
  'Provider ilegível': 'Unreadable provider',
  'Provider mudou durante hash': 'The provider changed while being hashed',
  'Use o comando oficial: uv cache prune ou uv cache clean.':
    'Use the official command: uv cache prune or uv cache clean.',
  'Use o comando oficial: go clean -modcache.':
    'Use the official command: go clean -modcache.',
  'Use o comando oficial: pnpm store prune.':
    'Use the official command: pnpm store prune.',
  'Use o comando oficial: bun pm cache rm.':
    'Use the official command: bun pm cache rm.',
  'Use o comando oficial: pre-commit gc ou pre-commit clean.':
    'Use the official command: pre-commit gc or pre-commit clean.',
  'Git excedeu o tempo limite.': 'Git timed out.',
  'Volume maior que o limite': 'Volume larger than the limit',
  'Manifesto excede o limite': 'The manifest exceeds the limit',
  'Helper encerrou o canal': 'The helper closed the channel',
  'Bytecode Python': 'Python bytecode',
  'Artefatos Cargo': 'Cargo artifacts',
  'Miniaturas XDG': 'XDG thumbnails',
  'Cache pip': 'pip cache',
  'Cache npm': 'npm cache',
  'Cache Next.js': 'Next.js cache',
};
