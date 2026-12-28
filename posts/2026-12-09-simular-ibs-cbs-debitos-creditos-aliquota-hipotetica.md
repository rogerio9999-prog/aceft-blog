---
titulo: "Como simular o IBS e a CBS na sua operação: a conta de débitos e créditos com alíquota hipotética"
titulo_seo: "Como simular o IBS e a CBS na sua empresa"
resumo: Antes de a Reforma Tributária pesar no caixa, a empresa pode montar uma simulação simples de débitos e créditos. Veja a estrutura da conta, um exemplo com alíquota inventada e os dados que mais mudam o resultado.
data: 2026-12-09
categoria: CBS / IBS
tags: [IBS, CBS, Reforma Tributária, crédito, simulação, transição]
fontes:
  - Emenda Constitucional nº 132/2023 | https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm
  - Lei Complementar nº 214/2025 (IBS, CBS e Imposto Seletivo) | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm
  - Receita Federal, Reforma Tributária do Consumo | https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/reforma-tributaria-do-consumo
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; o texto não cita alíquotas oficiais, artigos nem datas
  - Confirmar na LC 214/2025 que o IBS e a CBS não integram a própria base de cálculo (cobrança "por fora") e quais condições o crédito exige (documento fiscal idôneo, operação com contribuinte, vedações de uso pessoal e alheio à atividade)
  - Confirmar o tratamento do crédito sobre compras de fornecedor do Simples Nacional (valor efetivamente recolhido no Simples, salvo opção pelo regime regular)
  - A alíquota de 20% e a parcela de 4% do Simples são inventadas, apenas para ilustrar a mecânica; não representam a alíquota de referência
  - A simulação vale para o regime pleno; na transição, os percentuais e a convivência com ICMS, ISS, PIS e COFINS mudam conforme o cronograma vigente
faq:
  - A alíquota do exemplo é a que vai valer? | Não. A alíquota foi inventada só para mostrar a conta. Use a alíquota que o seu contador indicar, conforme a legislação vigente.
  - Dá para simular a transição com a mesma planilha? | Parcialmente. A estrutura de débitos e créditos é a mesma, mas na transição as alíquotas, os tributos antigos e os percentuais mudam ano a ano. Consulte o cronograma oficial.
  - O que mais altera o resultado da simulação? | A proporção de compras com direito a crédito, o regime dos fornecedores (Simples ou regular) e o tratamento tributário de cada produto.
---

A diretoria pergunta quanto a empresa vai pagar de IBS e CBS depois da Reforma. A resposta honesta é que ninguém sabe sem uma simulação com os dados da própria operação. A conta é simples na estrutura: débito sobre as vendas, menos crédito sobre as compras. O que dá trabalho é saber quais compras geram crédito.

## A estrutura da conta

O IBS e a CBS são não cumulativos. Em cada período, a empresa soma o imposto das vendas (débito) e subtrai o imposto das compras com direito a crédito. A diferença é o que paga. Se o crédito é maior, forma-se saldo a recuperar.

Dois pontos mudam a leitura em relação ao que se faz hoje com PIS, COFINS e ICMS:

- O crédito tende a ser mais amplo, sem a discussão sobre o que é insumo. Veja o texto sobre o [crédito amplo de IBS e CBS](/credito-amplo-ibs-cbs-uso-consumo/), que também traz as exceções.
- Os impostos são calculados "por fora": a base é o valor da operação sem o imposto. Por isso a simulação deve partir de valores sem imposto.

## Quais compras entram como crédito

Para a simulação, separe as compras do período em grupos:

1. **Insumos e mercadorias para revenda** de fornecedores do regime regular.
2. **Bens de capital** (máquinas, equipamentos, obras). Veja o [crédito de IBS e CBS na compra de máquinas](/credito-ibs-cbs-bens-de-capital/).
3. **Energia, frete, serviços** ligados à atividade.
4. **Compras de fornecedores do Simples Nacional.** O crédito, em regra, acompanha apenas o que o fornecedor recolheu. O texto sobre o [Simples e a Reforma](/simples-nacional-ibs-cbs-regime-regular-credito-clientes/) explica a lógica.
5. **Compras sem direito a crédito**: aquisições de uso pessoal, bens alheios à atividade, ou de quem não é contribuinte, conforme as vedações da lei.

Se o seu ERP tem o campo de natureza da operação, comece por ele. Os grupos acima podem ser montados a partir do plano de contas e do cadastro de fornecedores.

## Exemplo numérico (ilustrativo)

Use uma alíquota combinada de 20%, inventada para esta conta. Os valores são sem imposto.

| Item | Base (R$) | Cálculo | Imposto (R$) |
|---|---|---|---|
| Vendas do mês | 1.000.000,00 | x 20% | 200.000,00 (débito) |
| Insumos, fornecedores regulares | 400.000,00 | x 20% | 80.000,00 (crédito) |
| Bens de capital | 100.000,00 | x 20% | 20.000,00 (crédito) |
| Energia e serviços | 50.000,00 | x 20% | 10.000,00 (crédito) |
| Compras de fornecedores do Simples | 60.000,00 | parcela inventada de 4% | 2.400,00 (crédito) |
| Compras sem direito a crédito | 30.000,00 | n/a | 0,00 |

Total de créditos: R$ 112.400,00. Imposto a pagar: R$ 200.000,00 menos R$ 112.400,00 = R$ 87.600,00, ou 8,76% da receita.

Se os fornecedores do Simples estivessem no regime regular com a alíquota cheia, o crédito sobre esses R$ 60.000,00 seria R$ 12.000,00 em vez de R$ 2.400,00, e o imposto a pagar cairia R$ 9.600,00, para R$ 78.000,00. É o efeito que o comprador deve levar para a negociação de preço.

## O que mais muda o resultado

- **Classificação do produto.** Produto com redução de alíquota, regime específico ou isenção altera o débito. Veja o [checklist de classificação de produtos](/classificacao-produtos-reforma-tributaria-checklist/).
- **Prazo de recebimento e de pagamento.** Pode afetar o caixa, mesmo que a conta de imposto não mude. O texto sobre [split payment e capital de giro](/split-payment-capital-de-giro-industria/) trata do tema.
- **Contratos.** Cláusulas de preço e repasse de tributo precisam ser revisadas.
- **Cronograma.** A simulação de regime pleno não vale para os anos de transição. Consulte o [cronograma da Reforma para a indústria](/cronograma-reforma-tributaria-industria/).

## O que fazer agora

- Exporte as compras e as vendas dos últimos 12 meses por natureza e por fornecedor, sem os tributos atuais.
- Marque os fornecedores do Simples Nacional e os de regime regular.
- Monte a planilha com o débito, os grupos de crédito e a coluna de compras sem crédito.
- Rode a simulação com a alíquota indicada pelo seu contador e com mais de um cenário (alíquota maior e menor).
- Guarde as premissas por escrito, para refazer a conta quando a regulamentação mudar.
