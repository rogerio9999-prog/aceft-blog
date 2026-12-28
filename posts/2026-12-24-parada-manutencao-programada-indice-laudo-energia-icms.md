---
titulo: "Parada de manutenção programada e o índice do laudo de energia: como evitar crédito de ICMS a maior"
titulo_seo: "Parada de manutenção e o índice do laudo de energia"
resumo: Meses de parada de fábrica têm consumo de energia diferente do mês normal. Veja como tratar a parada no laudo para não aplicar um índice de aproveitamento que não representa o período.
data: 2026-12-24
categoria: Laudos Técnicos
tags: [ICMS, crédito de ICMS, laudo técnico, energia elétrica, índice de aproveitamento, Minas Gerais, fiscalização]
fontes:
  - Lei Complementar nº 87/1996 (Lei Kandir), art. 33, II (energia elétrica) e art. 20 (direito ao crédito) | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm
  - Secretaria de Estado de Fazenda de Minas Gerais, legislação tributária (RICMS/MG) | https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/
  - ANEEL, regulação do setor elétrico (medição e relacionamento com consumidores) | https://www.gov.br/aneel/pt-br
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar os links e o texto do art. 33, II e do art. 20 da LC 87/1996
  - Confirmar na legislação do estado do contribuinte (exemplo: RICMS/MG) como o crédito de energia na indústria é apurado e se há regra específica para períodos sem produção
  - Confirmar com o responsável técnico que assina o laudo como a parada será tratada na metodologia (período próprio ou índice anual)
  - Os números do exemplo são ilustrativos e não representam nenhuma empresa real
faq:
  - A energia consumida durante a parada de manutenção gera crédito de ICMS? | Depende do que foi consumido e do uso. A parte ligada ao processo produtivo segue a regra do estado. Iluminação administrativa e outros usos alheios à produção não entram no índice. O laudo precisa separar cada uso.
  - Posso usar o índice dos meses normais no mês de parada? | Em geral não é recomendável. Se o consumo do mês é muito diferente, o índice do período normal não representa aquele mês. O critério deve estar descrito no laudo e ser aplicado de forma consistente.
  - Preciso de laudo específico para a parada? | Não necessariamente. Mas a metodologia do laudo deve dizer como a parada é tratada, com base em registros de medição do período.
---

A fábrica para duas semanas por ano para manutenção geral. As máquinas ficam desligadas, mas a energia continua sendo consumida: iluminação, escritório, compressores de teste, equipamentos de oficina. A conta de luz do mês vem menor, porém com uma composição de uso muito diferente da dos outros meses. Se o crédito de ICMS é calculado com o mesmo índice do laudo, aplicado sem olhar o período, o resultado pode ficar maior do que a realidade. Na fiscalização, esse é um dos pontos que o auditor testa.

## Por que a parada importa no laudo

O crédito de ICMS sobre energia elétrica na indústria, em regra, alcança a parcela consumida no processo de industrialização. A regra geral está na Lei Complementar 87/1996, mas cada estado regulamenta a apuração (em Minas Gerais, no RICMS/MG). O laudo técnico transforma essa regra em um **índice de aproveitamento**: a proporção do consumo que está ligada ao processo produtivo.

Esse índice é calculado com base em um período de operação. Se o laudo foi feito observando a fábrica em regime normal, o índice descreve a fábrica em regime normal. Num mês de parada, a proporção entre uso produtivo e uso administrativo muda, porque a produção quase cessa e os usos de apoio continuam.

Para o conceito geral do índice, veja [como escolher entre média anual e mensal no laudo](/indice-energia-sazonal-media-anual-ou-mensal-laudo-icms/).

## Exemplo numérico (ilustrativo)

Considere uma indústria hipotética. O quadro abaixo é inventado para mostrar o raciocínio.

| Período | Consumo total (kWh) | Consumo no processo (kWh) | ICMS destacado nas faturas (R$) |
|---|---|---|---|
| 11 meses normais | 1.100.000 | 880.000 | 198.000 |
| 1 mês de parada | 30.000 | 2.000 | 5.400 |
| Ano | 1.130.000 | 882.000 | 203.400 |

O índice dos meses normais é 80% (880.000 de 1.100.000). O índice do ano inteiro é de 78,05% (882.000 de 1.130.000).

Se a empresa aplicasse os 80% sobre o ICMS do ano inteiro, o crédito seria de R$ 162.720. Com o índice que reflete o ano, o crédito é de R$ 158.760. A diferença é de R$ 3.960, e é crédito a maior que a empresa teria de explicar.

Os números foram recalculados em Python e são só ilustrativos. O ponto não é o valor, e sim o método: o índice precisa corresponder ao período em que é aplicado.

## Três formas de tratar a parada

1. **Índice anual ponderado.** O laudo considera os 12 meses e o consumo da parada entra no cálculo. É simples de aplicar e reflete o ano.
2. **Período próprio para a parada.** O laudo traz um índice para meses normais e outro para o período de parada, com medição ou levantamento de cargas que sustente o segundo.
3. **Exclusão do consumo da parada do crédito.** A empresa não aproveita crédito sobre o mês de parada. É conservador, e pode ser a melhor escolha quando o uso naquele mês não é bem documentado.

Qualquer que seja a escolha, ela deve estar descrita no laudo e aplicada igual em todos os anos. Mudar o critério de um ano para o outro, sem explicação, chama atenção.

## O que costuma dar problema

- Laudo feito em período normal e aplicado sem ressalva em meses atípicos.
- Parada que dura mais do que o previsto (reforma, falta de matéria-prima, greve) sem revisão do índice. Veja também [quando refazer o laudo após mudança no processo](/quando-refazer-laudo-energia-mudanca-processo-icms/).
- Registros da parada que não existem: cronograma, ordens de serviço, relatórios da manutenção.
- Consumo de equipamentos de teste e comissionamento pós-parada tratado como produção.

## O que fazer agora

- Liste os meses dos últimos cinco anos com parada geral ou parcial.
- Separe as faturas desses meses e compare o consumo com o dos meses vizinhos.
- Reúna o cronograma da parada, as ordens de serviço e, se existirem, os registros de medição por setor.
- Releia a metodologia do laudo vigente e confira se ela diz como a parada é tratada.
- Recalcule o crédito dos meses de parada com o critério do laudo e compare com o que foi escriturado na EFD ICMS/IPI.
