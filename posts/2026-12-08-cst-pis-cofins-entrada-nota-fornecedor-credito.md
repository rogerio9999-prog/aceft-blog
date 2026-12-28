---
titulo: "CST de PIS e COFINS na entrada: por que o código da nota do fornecedor não define o seu crédito"
titulo_seo: "CST de PIS e COFINS na entrada: qual código usar"
resumo: Muitas empresas copiam para a escrituração o CST de PIS e COFINS que veio na nota do fornecedor e perdem crédito. Entenda quem define o CST da entrada e como revisar o cadastro.
data: 2026-12-08
categoria: PIS e COFINS
tags: [CST, PIS, COFINS, EFD-Contribuições, crédito, cadastro fiscal]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Receita Federal, SPED EFD-Contribuições (Guia Prático e tabelas de CST) | http://sped.rfb.gov.br/pasta/show/1989
checagem:
  - Conferir no Guia Prático vigente da EFD-Contribuições a lista de CSTs de entrada (50 a 56, 60 a 66, 70 a 75, 98 e 99) e suas descrições
  - Os valores do exemplo são ilustrativos
  - Post escrito para repor a publicação de 08/12/2026; os links de fontes foram copiados de posts já publicados no blog
---

Numa revisão de créditos de PIS e COFINS, um achado se repete: o sistema da empresa importa a nota de compra e copia para a entrada o CST (Código de Situação Tributária) que o fornecedor informou na saída. Se o fornecedor usou um código de operação sem incidência, a entrada fica marcada como "sem direito a crédito", mesmo quando a compra é um insumo que gera crédito pela lei. O resultado é crédito perdido todo mês, sem ninguém perceber.

## Saída é uma coisa, entrada é outra

O CST da nota do fornecedor descreve a **operação dele**: se a venda foi tributada, se teve alíquota zero, se foi monofásica, se foi sem incidência. Ele serve para a apuração do fornecedor.

Na EFD-Contribuições do comprador, o CST da entrada descreve a **operação de quem compra**: se aquela aquisição dá direito a crédito e a que tipo de receita ela se vincula. A tabela tem códigos próprios para as entradas, como os da faixa 50 a 56 (operações com direito a crédito), 60 a 66 (crédito presumido), 70 a 75 (aquisições sem direito a crédito) e 98 e 99 (outras operações).

Ou seja: quem define o CST da entrada é o adquirente, a partir da sua própria situação. O direito ao crédito vem das Leis nº 10.637/2002 e nº 10.833/2003 (art. 3º) e do uso que a empresa dá ao bem ou serviço, e não do código que o fornecedor escolheu.

## Onde o erro custa crédito

| Situação | O que costuma acontecer | O que a empresa deveria analisar |
|---|---|---|
| Insumo comprado de fornecedor do Simples Nacional | Nota sem destaque e CST de saída que o sistema lê como "sem crédito" | A compra de insumo de empresa do Simples pode gerar crédito no regime não cumulativo; o tratamento depende da regra legal, não do CST do fornecedor |
| Peça de manutenção da linha de produção | Cadastro de produto genérico, CST de "outras operações" | Se for insumo pelo critério da essencialidade e relevância, entra com CST de crédito |
| Frete na compra de insumo | CT-e lançado sem vínculo com crédito | Pode compor o custo de aquisição do insumo e gerar crédito |
| Produto monofásico comprado para revenda | Sistema marca crédito por engano | Aqui o erro é o inverso: a revenda de monofásico em regra não gera crédito, e o crédito indevido vira passivo |

A última linha mostra que o problema não é só perder crédito. Copiar códigos sem análise também gera crédito indevido, que aparece num cruzamento da Receita.

## Exemplo ilustrativo

Uma indústria do Lucro Real compra, por mês, R$ 120.000 de insumos de fornecedores do Simples Nacional e R$ 40.000 de peças de manutenção da linha. O sistema lançava todas essas entradas com CST sem direito a crédito.

| Item | Valor mensal |
|---|---|
| Aquisições que, após análise, dão direito a crédito | R$ 160.000,00 |
| Crédito de PIS (1,65%) | R$ 2.640,00 |
| Crédito de COFINS (7,6%) | R$ 12.160,00 |
| **Crédito mensal não aproveitado** | **R$ 14.800,00** |

Em 12 meses, R$ 177.600. O valor só se sustenta se cada grupo de compras tiver a análise de por que é insumo, documentada. Veja como montar essa prova em [dossiê de insumos por gasto](/dossie-insumos-pis-cofins-essencialidade-relevancia-por-gasto/).

## Como corrigir na prática

1. **Separe o CST da entrada do CST da nota.** No ERP, a regra de entrada deve ser definida por produto ou por grupo de produtos (e pela finalidade da compra), e não copiada do XML do fornecedor.
2. **Revise o cadastro dos itens que mais pesam.** Comece pelos 50 itens de maior valor comprado no ano e classifique cada um: insumo, revenda, uso e consumo administrativo, ativo imobilizado, monofásico.
3. **Crie regras por finalidade.** O mesmo produto pode ser insumo numa unidade de produção e uso administrativo em outra. O cadastro precisa permitir essa distinção.
4. **Teste a EFD-Contribuições.** Depois de ajustar o cadastro, gere o arquivo de um mês e compare os créditos antes e depois.
5. **Avalie os meses anteriores.** Crédito não aproveitado pode, em regra, ser recuperado dentro do prazo de cinco anos, com retificação das obrigações na ordem correta. Veja [retificação do SPED na recuperação de créditos](/retificacao-sped-recuperacao-creditos/).

## O que fazer agora

- Pegue a EFD-Contribuições do último mês e filtre as entradas por CST.
- Veja quanto do valor de compras está em códigos sem direito a crédito.
- Escolha uma amostra dessas notas e confira se a classificação faz sentido para o uso real do bem ou serviço.
- Converse com quem configura o ERP para que o CST de entrada deixe de ser copiado do fornecedor.
- Se a diferença for relevante, faça a revisão dos últimos cinco anos com método e documentação.
