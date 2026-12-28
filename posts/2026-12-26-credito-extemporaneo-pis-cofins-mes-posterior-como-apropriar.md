---
titulo: "Crédito de PIS e COFINS esquecido: apropriar no mês atual ou retificar a EFD-Contribuições?"
titulo_seo: "Crédito de PIS e COFINS esquecido: como apropriar"
resumo: A empresa descobre notas de compra que não geraram crédito de PIS e COFINS no mês certo. Veja as opções (aproveitar depois ou retificar), os limites de prazo e os controles para não errar o valor.
data: 2026-12-26
categoria: PIS e COFINS
tags: [PIS, COFINS, EFD-Contribuições, não cumulatividade, crédito, Lucro Real, retificação de SPED, recuperação de créditos, revisão fiscal]
fontes:
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Receita Federal, EFD-Contribuições | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar o texto do art. 3º das Leis 10.637/2002 e 10.833/2003 sobre o aproveitamento do crédito em meses subsequentes
  - Confirmar na orientação vigente da Receita Federal e no guia da EFD-Contribuições se o crédito de meses anteriores deve ser lançado no mês atual (com indicação do período de origem) ou por retificação da escrituração
  - Confirmar o prazo de cinco anos para o aproveitamento e seu marco inicial no entendimento atual da Receita Federal
  - Confirmar as alíquotas gerais de 1,65% (PIS) e 7,6% (COFINS) no regime não cumulativo; o exemplo é ilustrativo e não representa nenhuma empresa real
faq:
  - Posso aproveitar em um mês crédito que não usei no mês da compra? | A legislação do regime não cumulativo admite aproveitar o crédito em meses subsequentes. O modo de escriturar (mês corrente ou retificação) deve seguir a orientação da Receita Federal para a EFD-Contribuições.
  - Existe prazo para aproveitar o crédito esquecido? | Em regra, a referência é de cinco anos, mas o marco inicial e a forma de contagem devem ser confirmados caso a caso.
  - Precisa retificar a EFD-Contribuições? | Depende do caso e do efeito na apuração e nos pagamentos. Em geral, retificar costuma ser o caminho quando o crédito altera um período já encerrado e há saldo a compensar ou pagamento a revisar.
---

Na revisão de fim de ano, o time fiscal encontra um lote de notas de insumos que ficou fora do crédito de PIS e COFINS em um mês de meados do ano. O crédito era devido, a nota estava correta, mas o item não foi marcado na escrituração. A dúvida é imediata: dá para aproveitar agora, ou é preciso refazer o mês de origem?

## O que a legislação permite, em termos gerais

No regime não cumulativo, o crédito que não foi aproveitado em determinado mês pode ser aproveitado nos meses subsequentes. Essa regra aparece nas leis de PIS e de COFINS não cumulativos (Leis 10.637/2002 e 10.833/2003) e ampara a ideia de que o direito não se perde porque o lançamento ocorreu depois.

O que muda de um caso para outro é o **como**: lançar o crédito no mês corrente, indicando o período de origem, ou retificar a EFD-Contribuições do mês em que a nota deveria ter gerado crédito. A orientação da Receita Federal e o guia da escrituração prevalecem para o procedimento. Para o contexto de retificação, veja [retificação de SPED na recuperação de créditos](/retificacao-sped-recuperacao-creditos/) e [denúncia espontânea e retificação da EFD-Contribuições](/denuncia-espontanea-retificar-efd-contribuicoes/).

## Aproveitar depois ou retificar: como decidir

| Situação | Caminho que costuma ser considerado |
|---|---|
| Crédito pequeno, sem efeito em pagamento de períodos anteriores | Aproveitar em mês subsequente, com o período de origem identificado |
| Crédito que reduziria tributo pago no mês de origem | Retificar o mês e tratar o indébito (restituição ou compensação) |
| Mês de origem com saldo credor acumulado | Retificar e acompanhar o saldo, que pode ter outro tratamento |
| Várias notas de períodos diferentes | Organizar em memória de cálculo por competência |

A tabela é um roteiro de análise, não uma resposta: o efeito concreto depende da apuração de cada mês.

## Exemplo numérico (ilustrativo)

Uma empresa hipotética, no regime não cumulativo, deixou de lançar R$ 200.000 em compras de insumos com direito a crédito. Com alíquotas de 1,65% (PIS) e 7,6% (COFINS):

| Tributo | Crédito (R$) |
|---|---|
| PIS (1,65%) | 3.300 |
| COFINS (7,6%) | 15.200 |
| **Total** | **18.500** |

As contas foram refeitas em Python. O valor de R$ 18.500 só se confirma depois de conferir se as notas atendem ao conceito de insumo, se a nota não foi cancelada ([status da NF-e](/nfe-cancelada-denegada-conferir-status-credito-pis-cofins/)) e se não há devolução ou estorno no período.

## Cuidados antes de lançar

- **Prova:** manter a nota, o pagamento e a justificativa do enquadramento como insumo. Veja [guarda de documentos para a prova do crédito](/guarda-documentos-prova-credito-pis-cofins-cinco-anos/).
- **Rateio:** empresas com receitas tributadas e não tributadas precisam aplicar o rateio proporcional ao crédito lançado depois. Veja [rateio de créditos](/rateio-creditos-pis-cofins-receita-tributada-nao-tributada/).
- **Conciliação:** o crédito deve aparecer de forma coerente na EFD-Contribuições, na contabilidade e, se houver compensação, no PER/DCOMP. Veja [memória de cálculo e conciliação](/memoria-calculo-credito-pis-cofins-conciliar-sped-dcomp/).
- **Prazo:** o limite de cinco anos corre contra a empresa. Quanto mais antigo o período, mais urgente separar o que será aproveitado.

## O que fazer agora

1. Liste as notas de entrada dos últimos 60 meses com CST de crédito vazio ou com código sem direito a crédito.
2. Separe por competência e confira o conceito de insumo item a item.
3. Monte uma memória de cálculo por mês de origem.
4. Verifique quais meses tiveram pagamento ou saldo que seria afetado.
5. Defina com o contador se o caminho será lançamento em mês subsequente ou retificação.
6. Arquive a documentação e a decisão, com data e responsável.
