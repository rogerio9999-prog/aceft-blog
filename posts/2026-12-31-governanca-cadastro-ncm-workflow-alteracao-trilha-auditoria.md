---
titulo: "Quem pode mudar a NCM no ERP? Workflow de aprovação e trilha de auditoria do cadastro de produtos"
titulo_seo: "Governança da NCM no ERP: aprovação e trilha"
resumo: A NCM do cadastro alimenta IPI, ICMS, PIS/COFINS e, em breve, IBS e CBS. Veja como controlar quem altera o código, com aprovação, justificativa e histórico que resistem à fiscalização.
data: 2026-12-31
categoria: Classificação Fiscal
tags: [NCM, classificação fiscal, cadastro de produtos, IPI, fiscalização, Reforma Tributária, cClassTrib]
fontes:
  - Receita Federal, Classificação Fiscal de Mercadorias: Nomenclatura Comum do Mercosul (NCM) | https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/ncm
  - Receita Federal, Tabela de Incidência do IPI (TIPI) | https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/legislacao/documentos-e-arquivos/tipi.pdf
  - Receita Federal, Notas Explicativas do Sistema Harmonizado (NESH) | https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/notas-explicativas-do-sistema-harmonizado
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar que os três links abrem e tratam de NCM, TIPI e NESH
  - Confirmar na legislação vigente a obrigatoriedade e a forma de informar a NCM nos documentos fiscais eletrônicos, e como o fisco trata a NCM errada, caso a caso
  - O texto não afirma penalidade, prazo ou valor; os reflexos em IPI, ICMS, PIS/COFINS, IBS e CBS dependem do produto e da legislação vigente
  - O exemplo de produtos e de divisão de tarefas é ilustrativo e não representa nenhuma empresa real
faq:
  - Quem deve aprovar a mudança de NCM de um produto? | Um responsável fiscal, de preferência diferente de quem cadastra o produto. Quem pede a alteração, quem aprova e quem executa devem ficar registrados.
  - Mudar a NCM no cadastro corrige notas já emitidas? | Não. Notas emitidas continuam com o código informado na época. A mudança vale daqui para frente, e o efeito sobre o passado deve ser analisado caso a caso, com apoio fiscal.
  - O que registrar quando a NCM muda? | Código anterior e novo, data, motivo, base técnica (ficha técnica, regras de classificação, NESH), responsável, aprovador e produtos afetados.
---

O ERP permite que qualquer usuário do cadastro mude a NCM de um produto, em um campo de texto, sem justificativa. Na quinta-feira, alguém corrige o código "para facilitar a nota". Na segunda, o IPI, o ICMS e o PIS/COFINS desse produto passam a ser calculados com outro enquadramento. Meses depois, ninguém sabe quem mudou, quando, nem por quê.

A NCM não é um dado de cadastro qualquer. Ela alimenta o IPI (pela TIPI), pode alterar o tratamento de ICMS e de PIS/COFINS (monofásico, alíquota zero, substituição tributária) e vai pesar na classificação para IBS e CBS. Por isso, merece controle de acesso e trilha de auditoria.

## O que um bom controle exige

1. **Separação de funções.** Quem solicita não aprova. Quem aprova não executa a alteração no ERP.
2. **Justificativa obrigatória.** Texto curto com a base técnica: ficha técnica, composição, função principal, regras gerais de interpretação e notas explicativas (NESH).
3. **Histórico imutável.** Código anterior, código novo, data, usuário e aprovador. Sem possibilidade de apagar.
4. **Vigência.** A mudança vale a partir de uma data. O que foi emitido antes não é reescrito.
5. **Revisão de impacto.** Antes de aprovar, rodar a lista de reflexos: IPI, ICMS (incluindo substituição tributária e CEST), PIS/COFINS e, quando aplicável, classificação tributária para IBS e CBS.

Veja a [memória de classificação fiscal](/memoria-de-classificacao-fiscal-ncm-justificar-decisao/), que serve de anexo ao pedido de mudança.

## Fluxo sugerido

| Etapa | Quem | Registro |
|---|---|---|
| Pedido de alteração | Cadastro, compras ou engenharia | Produto, motivo, evidências |
| Análise técnica | Fiscal ou consultoria | Memória de classificação |
| Revisão de impacto | Fiscal e contabilidade | Reflexos por tributo |
| Aprovação | Responsável fiscal | Assinatura e data |
| Execução no ERP | Cadastro | Log com código anterior e novo |
| Conferência | Fiscal | Teste de emissão e do SPED |

## Exemplo ilustrativo de divisão de tarefas

Uma empresa hipotética tem 3 pessoas no cadastro e 1 analista fiscal. Antes, as 3 pessoas do cadastro podiam alterar a NCM. Depois da regra, só o analista aprova e uma única pessoa executa. Nenhum cálculo de valor é feito aqui: o ganho é de rastreabilidade, e não de dinheiro, e não se promete economia de imposto.

## Sinais de que o controle está falhando

- Produtos com a mesma descrição e NCMs diferentes no cadastro (veja [NCM por família de produtos](/ncm-familia-de-produtos-cadastro-por-variacao/)).
- Alterações em lote feitas por planilha, sem aprovação.
- NCM diferente entre a nota de compra e o cadastro, sem explicação (veja [NCM divergente na nota do fornecedor](/ncm-divergente-nota-fornecedor-cadastro-produtos/)).
- Ninguém sabe dizer quando o código de um produto mudou.
- Produto novo liberado para venda sem passar pelo [roteiro de classificação](/produto-novo-roteiro-classificacao-ncm-antes-primeira-nota/).

## Por que isso importa agora

A classificação de produtos vai ganhar uma camada a mais com a Reforma Tributária, em que o código tributário do item (cClassTrib) conversa com a NCM. Um cadastro que já tem governança chega à transição com muito menos retrabalho.

## O que fazer agora

- Peça ao TI a lista de usuários com permissão para alterar a NCM no ERP.
- Reduza o acesso e defina quem solicita, quem aprova e quem executa.
- Ative o log de alteração do campo, se ainda não existe.
- Exija a memória de classificação em toda mudança.
- Faça uma amostra: escolha 20 produtos e reconstitua o histórico da NCM de cada um.
- Registre o procedimento por escrito e treine o cadastro.
