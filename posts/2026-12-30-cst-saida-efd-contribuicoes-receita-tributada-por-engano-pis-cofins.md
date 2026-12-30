---
titulo: "CST de saída errado no EFD-Contribuições: quando a empresa paga PIS e COFINS sobre receita que não era tributada"
titulo_seo: "CST de saída errado: PIS e COFINS pagos a maior"
resumo: Venda de produto monofásico, com alíquota zero ou isenta escriturada como tributável pode inflar a base de PIS e COFINS. Veja como revisar o CST de saída e quando há valor a recuperar.
data: 2026-12-30
categoria: PIS e COFINS
tags: [PIS, COFINS, EFD-Contribuições, CST, monofásico, recuperação de créditos, Lucro Real, retificação de SPED]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), arts. 1º e 2º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), arts. 1º e 2º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Receita Federal, SPED EFD-Contribuições (Guia Prático e tabelas de CST) | http://sped.rfb.gov.br/pasta/show/1989
  - Código Tributário Nacional, arts. 165 e 168 (restituição e prazo) | https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; conferir na Tabela de CST do Guia Prático da EFD-Contribuições vigente os códigos de saída citados (01, 04, 06, 07, 08, 09 e 49)
  - Confirmar as alíquotas gerais de 1,65% (PIS) e 7,6% (COFINS) no regime não cumulativo, usadas só no exemplo ilustrativo
  - Confirmar se o produto do caso concreto realmente se enquadra em regime monofásico, alíquota zero ou isenção, pela NCM e pela legislação vigente na data da venda
  - Lembrar que o erro no CST só gera valor a recuperar se o tributo foi de fato recolhido a maior; conferir o DARF e a DCTFWeb ou DCTF
  - Os números do exemplo são ilustrativos e não representam nenhuma empresa real
faq:
  - CST errado na saída significa que paguei imposto a mais? | Não necessariamente. O CST é a informação da escrituração. O pagamento a maior só ocorre se a base calculada com o CST errado foi levada à apuração e recolhida.
  - Como recuperar o que foi pago a maior? | Em regra, retificando a EFD-Contribuições e a declaração de débitos e pedindo restituição ou compensação por PER/DCOMP, dentro do prazo de cinco anos.
  - Devo revisar só o que mudou de CST? | Revise por NCM e por operação. Um mesmo produto vendido por anos com cadastro errado repete o erro em todas as notas.
---

Muitas empresas revisam com cuidado o crédito de PIS e COFINS das **compras** e esquecem das **vendas**. É nas saídas que um cadastro de produto errado pode gerar pagamento a maior silencioso: o item vendido com tributação monofásica, alíquota zero ou isenção sai da nota com o código de situação tributária (CST) de operação tributável, e a base do PIS e da COFINS fica inflada.

O ponto de partida é a Lei 10.637/2002 (PIS) e a Lei 10.833/2003 (COFINS). As tabelas de CST estão no Guia Prático da EFD-Contribuições, da Receita Federal.

## Como o erro nasce

- O cadastro do produto foi feito com a NCM errada ou desatualizada.
- O ERP aplica um CST padrão a todos os itens de uma família.
- A NCM mudou, a tributação do produto mudou, e ninguém revisou o cadastro.
- A empresa migrou de regime e manteve parametrizações antigas.

Veja também o roteiro de [produtos monofásicos e a NCM](/produtos-monofasicos-como-identificar-ncm/) e o cuidado com [CST de entrada](/cst-pis-cofins-entrada-nota-fornecedor-credito/).

## Códigos de saída que mais pedem revisão

| CST | Situação |
|---|---|
| 01 | Operação tributável com alíquota básica |
| 04 | Operação tributável monofásica, revenda a alíquota zero |
| 06 | Operação tributável a alíquota zero |
| 07 | Operação isenta da contribuição |
| 08 | Operação sem incidência da contribuição |
| 09 | Operação com suspensão da contribuição |
| 49 | Outras operações de saída |

Se um produto que deveria sair com 04, 06 ou 07 está saindo com 01, a base foi tributada sem necessidade. O caminho inverso também existe e é um risco: tributar de menos gera exposição a lançamento de ofício.

## Exemplo numérico (ilustrativo)

Uma empresa hipotética no Lucro Real, regime não cumulativo, vende R$ 1.000.000 em um mês. Desse total, R$ 120.000 são de produtos que, pela NCM e pela legislação, estariam fora da tributação (por exemplo, revenda de item monofásico), mas saíram com CST 01.

| Item | Valor |
|---|---|
| Receita escriturada como tributável indevidamente | R$ 120.000 |
| PIS (1,65%) | R$ 1.980 |
| COFINS (7,6%) | R$ 9.120 |
| Total pago a maior no mês | R$ 11.100 |

As contas foram refeitas em Python (120.000 x 9,25% = 11.100). O exemplo é meramente ilustrativo. Na prática, é preciso descontar eventuais créditos já apropriados e conferir o que foi de fato recolhido, não só o que aparece no CST.

## Como fazer a revisão

1. **Extraia as saídas** da EFD-Contribuições dos últimos 60 meses, agrupadas por NCM e por CST.
2. **Marque as NCM** cujo CST oscila ao longo do tempo ou destoa do esperado.
3. **Confirme a tributação** de cada NCM na legislação da época de cada venda.
4. **Compare com a apuração:** o valor do CST errado foi parar no débito apurado e pago?
5. **Retifique** a escrituração e a declaração de débitos. Veja [retificação de SPED na recuperação de créditos](/retificacao-sped-recuperacao-creditos/).
6. **Peça a restituição ou compense** por PER/DCOMP, respeitando o prazo de cinco anos.

## Cuidados

- Retifique antes de pedir. PER/DCOMP com escrituração divergente costuma gerar cobrança. Veja [retificar a EFD-Contribuições](/denuncia-espontanea-retificar-efd-contribuicoes/).
- Se a mudança de CST altera o rateio de créditos entre receitas tributadas e não tributadas, o crédito das entradas também muda. Veja [rateio de créditos](/rateio-creditos-pis-cofins-receita-tributada-nao-tributada/).
- A análise é por caso. Produtos em regime especial têm regras e vigências próprias.

## O que fazer agora

- Peça ao TI um relatório de saídas por NCM, CST e valor, dos últimos cinco anos.
- Separe as NCM com CST divergente e confira cada uma contra a legislação.
- Compare a base escriturada com a base apurada e com os DARF pagos.
- Corrija o cadastro no ERP para parar o erro na origem.
- Só depois monte a retificação e o pedido de restituição ou compensação.
