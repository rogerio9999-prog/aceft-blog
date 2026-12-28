---
titulo: "Fechamento mensal de PIS e COFINS: checklist para conferir os créditos antes de transmitir a EFD-Contribuições"
titulo_seo: "Checklist do fechamento mensal de PIS e COFINS"
resumo: Boa parte do crédito perdido nasce no fechamento do mês, não em tese jurídica. Um checklist de conferência antes de transmitir a EFD-Contribuições evita crédito esquecido e crédito indevido.
data: 2026-12-27
categoria: PIS e COFINS
tags: [PIS, COFINS, EFD-Contribuições, não cumulatividade, crédito, Lucro Real, revisão fiscal, recuperação de créditos]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Receita Federal, EFD-Contribuições | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - Confirmar as alíquotas gerais de 1,65% (PIS) e 7,6% (COFINS) do regime não cumulativo; o exemplo é ilustrativo e não representa nenhuma empresa real
  - Confirmar no guia prático da EFD-Contribuições vigente os códigos CST e os registros citados de forma geral
  - O texto não trata de regimes especiais, de produtos monofásicos nem de receitas com tratamento próprio
faq:
  - Qual a causa mais comum de crédito de PIS e COFINS perdido? | Erro de cadastro e de parametrização no ERP, como CST de entrada sem crédito em item que dá direito, e notas que nem chegaram à escrituração.
  - O checklist vale para empresas do Lucro Presumido? | Em regra o Lucro Presumido é cumulativo e sem crédito de insumos. O checklist é voltado ao Lucro Real não cumulativo.
  - Quanto tempo antes do prazo devo conferir a EFD? | O ideal é reservar alguns dias antes da transmissão para corrigir o que a conferência achar, em vez de conferir no último dia.
---

O fechamento do mês termina, a EFD-Contribuições é transmitida e só meses depois alguém percebe que um lote de notas ficou com o código de crédito errado. O crédito era devido, o prazo de cinco anos ainda corre, mas agora é retrabalho: retificação, memória de cálculo, às vezes PER/DCOMP. A conferência antes da transmissão custa muito menos.

## Um checklist em seis passos

Este roteiro serve para empresas no Lucro Real, no regime não cumulativo (Leis 10.637/2002 e 10.833/2003).

### 1. Notas de entrada: todas chegaram?

Compare as notas recebidas na caixa da empresa (XML) com as escrituradas. Nota que não entrou no ERP não gera crédito. Veja também a [conferência de status da NF-e](/nfe-cancelada-denegada-conferir-status-credito-pis-cofins/).

### 2. CST de entrada: o código bate com a natureza do gasto?

O CST (código de situação tributária) define se a entrada gera ou não crédito. Item de insumo com CST de "sem direito a crédito" é perda direta. Item de uso pessoal com CST de crédito é risco de glosa. Consulte o [CST de entrada](/cst-pis-cofins-entrada-nota-fornecedor-credito/).

### 3. Fornecedor: o regime dele muda o crédito?

Compra de fornecedor do Simples Nacional, por exemplo, tem tratamento próprio. Veja [compras de fornecedor do Simples](/compra-fornecedor-simples-nacional-credito-pis-cofins/).

### 4. Devoluções, descontos e cancelamentos

Devolução de compra exige estorno do crédito. Desconto incondicional reduz a base. Veja [devolução de compras](/devolucao-de-compras-estorno-credito-pis-cofins/) e [desconto incondicional](/desconto-incondicional-nota-compra-base-credito-pis-cofins/).

### 5. Totais: a EFD fecha com a contabilidade?

Compare o total de créditos da escrituração com as contas contábeis de compras e despesas. Diferenças relevantes têm explicação ou erro. Veja a [conciliação com a contabilidade e a DCTF](/conciliar-efd-contribuicoes-contabilidade-dctf/).

### 6. Saldo credor e Bloco M

Se houver saldo de crédito, confira o controle no Bloco M. Veja [saldo credor e crédito parado](/saldo-credor-pis-cofins-bloco-m-controle-credito-parado/).

## Exemplo numérico (ilustrativo)

Uma empresa hipotética no Lucro Real tem R$ 500.000 em compras que dão direito a crédito em um mês. Com as alíquotas gerais de 1,65% (PIS) e 7,6% (COFINS), o crédito esperado é:

| Item | Valor (R$) |
|---|---|
| PIS (1,65% de 500.000) | 8.250 |
| COFINS (7,6% de 500.000) | 38.000 |
| Total de crédito | 46.250 |

Suponha que R$ 60.000 dessas compras saíram com CST sem direito a crédito por erro de parametrização. O crédito deixado de apurar é de R$ 990 de PIS mais R$ 4.560 de COFINS, ou R$ 5.550 no mês. Contas refeitas em Python. Repetido por doze meses, o mesmo erro passa de R$ 66.000 em créditos não aproveitados (R$ 5.550 x 12). O número é ilustrativo e depende de cada caso.

## O que fazer agora

1. Defina uma data interna de conferência alguns dias antes do prazo de transmissão.
2. Gere um relatório de entradas por CST e valor e olhe primeiro os maiores valores sem crédito.
3. Peça ao TI uma lista de itens cujo CST foi alterado no mês.
4. Registre cada correção feita, com data e responsável, para formar a [memória de cálculo](/memoria-calculo-credito-pis-cofins-conciliar-sped-dcomp/).
5. Se o erro vier de meses anteriores, veja como [apropriar crédito extemporâneo](/credito-extemporaneo-pis-cofins-mes-posterior-como-apropriar/).
