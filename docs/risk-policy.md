# Política de risco

O scan atribui um de três riscos a cada item. O [registro de detectores](detectors.md) define o que cada detector pode propor; o risco só pode ficar mais restritivo a partir dali.

- **`low` (seguro):** padrão validado, recriável e dentro do escopo. Pode entrar no lote de um clique. Nada é executado sem confirmação. Exceção: o que já está na Lixeira nunca vem marcado, porque só sai com exclusão permanente.
- **`review` (revisar):** recriável, mas com custo de download, reconstrução ou estado local. Começa desmarcado e mostra o que se perde e como refazer.
- **`protected` (protegido):** sem ação. Vale para toda incerteza: cobertura incompleta, formato desconhecido, estado, sessões, memória, credenciais, Git e dados pessoais.

A idade de um arquivo nunca reduz o risco. Um valor não medido aparece como desconhecido, nunca como zero. Itens duplicados ou com cobertura sobreposta impedem o plano. A demonstração (`--demo`) usa só dados sintéticos e não executa ações.
