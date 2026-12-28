---
titulo: "Desconto na nota de compra e crédito de PIS e COFINS: qual valor entra na base do crédito"
titulo_seo: "Desconto na nota e a base do crédito de PIS/COFINS"
resumo: O crédito de PIS e COFINS no Lucro Real parte do custo de aquisição. Veja como descontos, abatimentos e devoluções mudam a base e como evitar crédito a maior na EFD-Contribuições.
data: 2026-12-23
categoria: PIS e COFINS
tags: [PIS, COFINS, não cumulatividade, crédito, Lucro Real, EFD-Contribuições, custo de aquisição]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Receita Federal, EFD-Contribuições | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar os links e o texto do art. 3º das Leis 10.637/2002 e 10.833/2003
  - Confirmar, em cada período, as alíquotas de PIS (1,65%) e COFINS (7,6%) do regime não cumulativo e se a atividade da empresa não está em regime específico
  - Confirmar o tratamento de descontos condicionais, abatimentos posteriores e bonificações em mercadoria com a orientação vigente da Receita Federal e com o contador da empresa; o texto trata esses pontos de forma geral
  - Os números do exemplo são ilustrativos e não representam nenhuma empresa real
faq:
  - Desconto concedido na própria nota reduz o crédito de PIS e COFINS? | Sim. Se o valor da nota já vem líquido do desconto incondicional, o custo de aquisição é o valor líquido e o crédito é calculado sobre ele.
  - E o desconto dado depois, fora da nota? | Depende da natureza do desconto e de como a empresa o contabiliza. Trate caso a caso e registre o critério, porque o ajuste pode exigir estorno ou reconhecimento diferente do crédito.
  - Posso calcular o crédito sobre o valor cheio da tabela do fornecedor? | Não. O crédito parte do custo de aquisição efetivo, e não do preço de tabela. Calcular sobre valor maior que o pago gera crédito a maior.
---

O comprador negociou um desconto com o fornecedor e a nota chegou com o valor líquido. O sistema, porém, foi parametrizado para calcular o crédito de PIS e COFINS sobre o valor do pedido, que era o preço de tabela. A diferença parece pequena em cada nota. Em um ano, com milhares de notas, vira crédito a maior na EFD-Contribuições, e a Receita encontra isso cruzando nota e escrituração.

## Qual é a base do crédito

No regime não cumulativo (Lucro Real), o crédito de PIS e COFINS sobre bens para revenda e insumos é calculado sobre o valor da aquisição, aplicando-se as alíquotas do regime. Na prática, a base é o **custo de aquisição efetivamente suportado pela empresa**. Não é o preço de tabela, nem o valor do pedido, nem o valor que a empresa gostaria de ter pago.

Por isso, o que reduz o valor da nota reduz também o crédito. O que não reduz o valor da nota precisa ser analisado.

## Tipos de desconto e o que muda

| Situação | Efeito geral na base do crédito |
|---|---|
| Desconto incondicional, já abatido do valor da nota | A nota já vem líquida; a base é o valor líquido |
| Desconto concedido depois da nota, por acordo comercial | Analisar a natureza e o registro contábil; pode exigir ajuste do crédito |
| Desconto por pagamento antecipado | Em regra tratado como encargo financeiro, não como redução do custo; confirmar o critério |
| Abatimento por defeito ou avaria | Reduz o custo; ajustar o crédito |
| Devolução de mercadoria | Estorno do crédito correspondente |

A linha entre desconto comercial e financeiro é a que mais gera dúvida. Por isso o ponto está em `checagem`: o tratamento depende da forma como o desconto é contratado e contabilizado, e deve ser validado com o contador da empresa.

## Exemplo numérico ilustrativo

Os valores abaixo são inventados. Uma indústria compra insumos que dão direito a crédito. O preço de tabela é de R$ 10.000,00. O fornecedor concede R$ 500,00 de desconto incondicional e destaca na nota o valor líquido de R$ 9.500,00.

Com as alíquotas de 1,65% (PIS) e 7,6% (COFINS), somando 9,25%:

- crédito correto, sobre R$ 9.500,00: R$ 156,75 de PIS + R$ 722,00 de COFINS = R$ 878,75;
- crédito calculado sobre o preço de tabela (R$ 10.000,00): R$ 925,00.

O sistema que usa o valor do pedido credita R$ 46,25 a mais por operação. Em 1.000 operações iguais no ano, são R$ 46.250,00 de crédito indevido, sujeito a glosa e multa. O exemplo é só para mostrar a ordem de grandeza do erro.

## Onde o erro nasce

Os casos mais comuns de crédito a maior por desconto são:

1. **Parametrização do ERP** que lê o preço do pedido de compra em vez do valor da nota de entrada;
2. **Desconto lançado em outro documento** (nota de abatimento, crédito comercial) que o fiscal não vincula à compra original;
3. **Bonificação em mercadoria**, em que o produto chega sem custo de aquisição claro e o sistema credita sobre um valor de referência;
4. **Devolução parcial** sem estorno proporcional do crédito (veja [o estorno do crédito na devolução de compras](/devolucao-de-compras-estorno-credito-pis-cofins/));
5. **Nota de ajuste de preço** emitida meses depois, que ninguém concilia com o lançamento original.

## Como a conciliação deve funcionar

Uma rotina mensal simples resolve a maior parte dos casos:

- cruzar o valor do crédito apurado com o valor líquido das notas de entrada;
- listar as notas de entrada com valor diferente do pedido de compra;
- separar os documentos de abatimento e ajuste e vinculá-los à nota original;
- tratar as bonificações em lista própria, com análise documentada de cada tipo;
- guardar a justificativa de cada ajuste junto com os documentos (veja [o que guardar para provar o crédito por cinco anos](/guarda-documentos-prova-credito-pis-cofins-cinco-anos/)).

Quando a empresa descobre o erro, a correção passa por retificar a EFD-Contribuições e, se houve compensação ou pagamento com base no crédito a maior, ajustar também as declarações. Esse caminho deve ser avaliado com cuidado, porque envolve as regras de retificação e eventual denúncia espontânea.

## O que fazer agora

- Extraia as notas de entrada de um mês e compare o valor da nota com a base usada no crédito.
- Verifique no ERP de onde vem o valor que alimenta o cálculo: nota, pedido ou tabela.
- Liste as notas de abatimento, ajuste e bonificação do período e vincule cada uma à compra original.
- Documente por escrito o critério para descontos condicionais e financeiros.
- Se encontrar diferença recorrente, refaça a apuração dos períodos abertos antes de qualquer pedido de compensação.
