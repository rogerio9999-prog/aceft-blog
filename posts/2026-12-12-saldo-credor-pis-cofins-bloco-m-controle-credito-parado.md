---
titulo: "Crédito de PIS e COFINS que sobra no mês: como acompanhar o saldo no Bloco M e não deixar o crédito parado"
titulo_seo: "Saldo de PIS e COFINS no Bloco M: como controlar"
resumo: Quando os créditos superam os débitos de PIS e COFINS, o saldo é transportado para o mês seguinte. Veja como acompanhar esse saldo na EFD-Contribuições, conferir a conta e decidir entre manter, compensar ou pedir ressarcimento.
data: 2026-12-12
atualizado: 2027-01-01
redireciona_de: [saldo-credor-pis-cofins-controle-conta-grafica-efd]
categoria: PIS e COFINS
tags: [PIS, COFINS, EFD-Contribuições, não cumulatividade, Lucro Real, compensação, PER/DCOMP]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Lei nº 9.430/1996, art. 74 (compensação) | https://www.planalto.gov.br/ccivil_03/leis/l9430.htm
  - Receita Federal, página institucional | https://www.gov.br/receitafederal/pt-br
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução. O texto descreve de forma geral que o crédito não aproveitado em um mês pode ser utilizado nos meses seguintes, conforme o art. 3º das Leis 10.637/2002 e 10.833/2003
  - Confirmar na redação vigente das duas leis o parágrafo que trata do aproveitamento do crédito nos meses subsequentes e se há limite de prazo
  - Confirmar no Guia Prático da EFD-Contribuições a estrutura exata dos registros do Bloco M citados (apuração e controle de créditos). O texto os descreve de forma geral
  - O texto não detalha as hipóteses em que cabe ressarcimento em espécie (como exportação), tratadas em outro post. Confirmar em cada caso
  - Valores do exemplo são ilustrativos e não representam nenhuma empresa real
faq:
  - O crédito de PIS e COFINS que não foi usado em um mês se perde? | Em regra, no regime não cumulativo o saldo pode ser aproveitado nos meses seguintes, conforme as leis de regência. O que costuma gerar perda é a falta de controle: crédito não escriturado, escriturado com erro ou sem prova.
  - Saldo de crédito pode ser compensado com outros tributos? | Em determinadas situações, a lei admite ressarcimento ou compensação, em geral ligados a receitas de exportação, vendas não tributadas e outras hipóteses previstas. Cada hipótese tem requisitos próprios e exige análise do caso.
  - Onde acompanho o saldo? | Na EFD-Contribuições, o Bloco M traz a apuração do mês e o controle dos créditos. A conciliação com a contabilidade mostra se o saldo declarado faz sentido.
  - Preciso de um controle fora da EFD-Contribuições? | Na prática, sim. A escrituração mostra o saldo, mas um controle próprio, mês a mês, ajuda a achar divergências e a sustentar o crédito em uma intimação.
---

Em alguns meses, a empresa do Lucro Real apura mais crédito de PIS e COFINS do que débito. Compra muito insumo, faz um investimento, tem receita sazonal. O saldo não aparece no caixa: fica no sistema como "crédito a utilizar". Se ninguém o acompanha, ele envelhece sem ser conferido, e conferir só no momento em que se quer usar costuma revelar erros que já estavam lá.

## Como o saldo nasce

No regime não cumulativo, a empresa calcula as contribuições sobre as receitas e desconta os créditos permitidos em lei. Quando os créditos do mês superam o valor devido, o excedente não é pago ao fisco nem devolvido automaticamente: em regra, é transportado para ser descontado nos meses seguintes, conforme o art. 3º das Leis 10.637/2002 (PIS) e 10.833/2003 (COFINS).

Isso vale para PIS e COFINS separadamente. Cada contribuição tem seu próprio saldo, e a conferência precisa ser feita nos dois.

## O que acompanhar na EFD-Contribuições

A EFD-Contribuições (Escrituração Fiscal Digital das contribuições) organiza a apuração em blocos. O **Bloco M** traz o resultado do mês e o controle dos créditos. A leitura útil, todo mês, é simples:

- **Saldo inicial** de crédito (vindo do mês anterior).
- **Créditos novos** apurados no mês.
- **Débitos** do mês.
- **Saldo final** transportado.

Se o saldo inicial de um mês não bate com o final do mês anterior, há erro de escrituração, retificação feita só em parte ou arquivo que não foi reenviado. Em fiscalização, a primeira pergunta é de onde veio cada parcela do saldo.

## Exemplo numérico ilustrativo

Os valores abaixo são inventados e não representam nenhuma empresa. A tabela soma PIS e COFINS para simplificar.

| Item | Mês 1 | Mês 2 |
|---|---|---|
| Saldo inicial de crédito | R$ 0,00 | R$ 7.500,00 |
| Créditos novos do mês | R$ 41.000,00 | R$ 36.000,00 |
| Débitos do mês | R$ 33.500,00 | R$ 38.000,00 |
| Saldo final | R$ 7.500,00 | R$ 5.500,00 |

Conta do mês 2: 7.500 + 36.000 - 38.000 = 5.500. No mês 1, a empresa não paga nada e carrega R$ 7.500,00. No mês 2, usa o saldo antigo e carrega o que sobra. O controle do saldo depende de os créditos novos estarem corretos: se o mês 1 incluiu crédito indevido, o saldo carregado perpetua o erro.

## Como montar um controle próprio

A escrituração mostra o saldo, mas não conta a história dele. Uma planilha ou um relatório do ERP, com uma linha por mês e por contribuição, resolve:

| Coluna | O que registra |
|---|---|
| Saldo inicial | Saldo final do mês anterior |
| Créditos do mês | Total por tipo: insumos, energia, aluguel, ativo |
| Débito do mês | Contribuição devida sobre as receitas |
| Crédito utilizado | O que foi descontado do débito |
| Outras utilizações | Compensações, com o número do PER/DCOMP |
| Saldo final | Saldo inicial + créditos - utilizações |

Separar por tipo de crédito ajuda quando é preciso refazer só uma parte da base. E uma correção antiga muda tudo o que vem depois. Exemplo ilustrativo, só com a COFINS: saldo inicial de R$ 40.000, créditos de R$ 30.000 e uso de R$ 25.000 deixam saldo de R$ 45.000. Se uma revisão reduz os créditos do mês para R$ 24.000, o saldo cai para R$ 39.000, e os meses seguintes precisam ser recalculados em cascata.

## A conciliação de todo mês

1. **Saldo** da EFD-Contribuições com o saldo do controle.
2. **Créditos por tipo** com os relatórios do ERP e o razão contábil. Veja a [conciliação com a contabilidade e a DCTF](/conciliar-efd-contribuicoes-contabilidade-dctf/).
3. **Utilizações** com os PER/DCOMP transmitidos, pelo número de cada pedido. A [memória de cálculo do crédito](/memoria-calculo-credito-pis-cofins-conciliar-sped-dcomp/) mostra como amarrar os dois.
4. **Retificações:** quando um mês é retificado, refaça os seguintes.

## Por que o saldo "dorme"

- **Crédito escriturado sem prova.** O saldo existe no arquivo, mas a nota, o contrato ou a ficha do insumo não sustentam a parcela.
- **Retificação que não reabriu os meses seguintes.** Corrige-se o mês 3, mas o saldo dos meses 4 em diante continua com o valor antigo. Veja [retificação de SPED](/retificacao-sped-recuperacao-creditos/).
- **Conceito de insumo aplicado de forma inconsistente.** O mesmo gasto gera crédito em um mês e não em outro. Sobre os erros mais comuns, há o post sobre [erros de crédito na EFD-Contribuições](/efd-contribuicoes-erros-comuns-credito/).
- **Rateio mal calculado** quando há receitas tributadas e não tributadas.

## Manter, compensar ou pedir ressarcimento

A decisão depende da origem do crédito:

1. **Manter e descontar nos meses seguintes:** é o caminho padrão, enquanto houver débito para absorver o saldo.
2. **Compensar ou pedir ressarcimento:** a lei admite essas vias em hipóteses específicas, ligadas a certas receitas (como exportação). Exigem PER/DCOMP, prova do crédito e atenção ao prazo. Para o caso de ressarcimento de PIS e COFINS, veja o post sobre [ressarcimento de saldo credor na exportação](/ressarcimento-saldo-credor-pis-cofins-exportacao/).
3. **Revisar antes de usar:** se o saldo é grande e pouco conferido, uma revisão do período antes de qualquer pedido evita que a empresa leve um crédito errado para a Receita.

O direito ao crédito depende da análise do caso concreto. O texto mostra a lógica de controle, não afirma que a sua empresa tem saldo a recuperar.

## O que fazer agora

- Extraia da EFD-Contribuições o saldo de crédito de cada mês dos últimos doze meses e confira se o saldo final de um mês é o inicial do seguinte.
- Monte o controle próprio, por contribuição e por tipo de crédito, e concilie o saldo final com a contabilidade.
- Relacione os PER/DCOMP transmitidos e confira se cada um usou crédito com saldo comprovado.
- Selecione as maiores parcelas de crédito e verifique a prova: nota, contrato, laudo ou ficha de insumo.
- Confira se houve retificação de algum mês e se os meses seguintes foram reescriturados.
- Identifique a origem do saldo (insumos, ativo, aluguel, frete) e avalie se algum tipo precisa de rateio.
- Só depois decida se o saldo será mantido, compensado ou objeto de pedido de ressarcimento.
