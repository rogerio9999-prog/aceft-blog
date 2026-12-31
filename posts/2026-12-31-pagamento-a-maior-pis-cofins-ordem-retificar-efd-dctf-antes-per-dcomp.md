---
titulo: "Pagou PIS e COFINS a maior? A ordem certa: retificar a EFD, a DCTF e só então pedir o crédito"
titulo_seo: "PIS e COFINS pagos a maior: ordem das retificações"
resumo: Antes de transmitir PER/DCOMP de pagamento a maior de PIS e COFINS, a empresa precisa acertar a EFD-Contribuições, a DCTF e a contabilidade. Veja a sequência e os erros que travam o pedido.
data: 2026-12-31
categoria: Recuperação de Créditos
tags: [PIS, COFINS, PER/DCOMP, EFD-Contribuições, retificação de SPED, compensação, recuperação de créditos, revisão fiscal]
fontes:
  - Código Tributário Nacional (Lei nº 5.172/1966), arts. 165 e 168 | https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm
  - Lei nº 9.430/1996, art. 74 (compensação por declaração) | https://www.planalto.gov.br/ccivil_03/leis/l9430.htm
  - Receita Federal, EFD-Contribuições | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar o texto dos arts. 165 e 168 do CTN e do art. 74 da Lei 9.430/1996
  - Confirmar na legislação e nos manuais vigentes da Receita Federal a ordem e as condições de retificação da DCTF (e da DCTFWeb, quando for o caso) e da EFD-Contribuições antes do PER/DCOMP, inclusive limites e prazos de retificação
  - Confirmar o prazo de cinco anos e seu marco inicial para o pedido de restituição ou compensação no caso concreto
  - As alíquotas de 1,65% (PIS) e 7,6% (COFINS) do regime não cumulativo são usadas só como hipótese do exemplo, que é ilustrativo e não representa nenhuma empresa real
faq:
  - Posso compensar o pagamento a maior sem retificar a EFD-Contribuições? | Não é recomendável. Se a escrituração e a declaração continuarem mostrando o débito original, o pedido tende a não ser reconhecido. Retifique antes e confira o procedimento vigente.
  - Qual o prazo para pedir o crédito do pagamento a maior? | Em regra, cinco anos, conforme o CTN, mas o marco inicial e a forma de contagem devem ser confirmados no caso concreto.
  - A retificação sozinha devolve o dinheiro? | Não. Ela só corrige a informação. O dinheiro volta por restituição ou compensação, por meio do PER/DCOMP, depois que o crédito está comprovado.
---

A empresa descobre que apurou PIS e COFINS sobre uma receita que não era tributável, ou que pagou o DARF em duplicidade. O financeiro quer transmitir logo o PER/DCOMP. Mas se a EFD-Contribuições, a DCTF e a contabilidade continuam mostrando o débito original, o pedido nasce com um problema: o sistema da Receita enxerga um pagamento que "corresponde" a um débito confessado, e não um pagamento a maior.

## Por que a ordem importa

O crédito nasce de um pagamento indevido ou maior que o devido. Para o fisco reconhecer isso, as informações precisam contar a mesma história:

1. A apuração correta (EFD-Contribuições).
2. A confissão do débito (DCTF ou DCTFWeb, conforme o caso).
3. O pagamento (DARF).
4. A contabilidade.

Se a DCTF ainda mostra o débito maior, o DARF fica vinculado a ele e não aparece como saldo disponível para compensação. A regra de compensação e restituição vem do CTN (arts. 165 e 168) e do art. 74 da Lei 9.430/1996.

## A sequência prática

1. **Confirme o erro.** Reapure o período com a base correta e identifique o que está errado (receita, CST, exclusão, alíquota ou pagamento duplicado).
2. **Retifique a EFD-Contribuições** dos períodos afetados, conforme a orientação da Receita. Veja [retificação de SPED e recuperação de créditos](/retificacao-sped-recuperacao-creditos/).
3. **Retifique a DCTF** (ou a DCTFWeb) para reduzir o débito. Isso libera o DARF como pagamento a maior.
4. **Ajuste a contabilidade** e guarde a memória de cálculo.
5. **Transmita o PER/DCOMP** com o crédito corretamente identificado. Veja o passo a passo em [PER/DCOMP](/per-dcomp-compensacao-passo-a-passo/).
6. **Acompanhe o processamento** e responda a eventuais intimações.

Se o período ainda tem débitos confessados e pagos de forma correta, atenção à compensação: veja [compensação não homologada e seus riscos](/compensacao-nao-homologada-riscos/).

## Exemplo numérico (ilustrativo)

Uma empresa hipotética declarou receita tributada de R$ 1.000.000 em um mês, mas R$ 100.000 eram receitas de venda não sujeitas à contribuição. Usando 1,65% (PIS) e 7,6% (COFINS) como hipótese:

| Item | Declarado | Correto | Diferença |
|---|---|---|---|
| Base de cálculo | R$ 1.000.000 | R$ 900.000 | R$ 100.000 |
| PIS (1,65%) | R$ 16.500 | R$ 14.850 | R$ 1.650 |
| COFINS (7,6%) | R$ 76.000 | R$ 68.400 | R$ 7.600 |
| Total | R$ 92.500 | R$ 83.250 | R$ 9.250 |

Refizemos as contas em Python: 100.000 x 1,65% = 1.650; 100.000 x 7,6% = 7.600; soma de R$ 9.250. Antes do PER/DCOMP, EFD e DCTF precisam mostrar o débito de R$ 83.250, e não mais o de R$ 92.500. O exemplo é ilustrativo e ignora créditos, outras exclusões e a atualização pela Selic.

## O que costuma travar o pedido

- DCTF não retificada: o DARF continua "usado" pelo débito original.
- EFD retificada em um mês, mas não nos meses seguintes que dependem do saldo de crédito.
- Pagamento feito com código de receita ou período de apuração errado.
- Crédito que depende de tese ainda em discussão, sem análise do risco.
- Documentos que não sustentam a diferença apurada.

Para conciliar as pontas, use o roteiro de [conciliação entre EFD-Contribuições, contabilidade e DCTF](/conciliar-efd-contribuicoes-contabilidade-dctf/).

## O que fazer agora

- Liste os períodos com possível pagamento a maior e o motivo de cada um.
- Reapure cada período e guarde a memória de cálculo.
- Levante os DARFs, os comprovantes e as DCTFs transmitidas.
- Defina a ordem: EFD, DCTF, contabilidade e só então o PER/DCOMP.
- Confira o prazo de cinco anos de cada período antes de começar.
- Registre quem aprovou a retificação e a compensação, e guarde tudo por cinco anos.
