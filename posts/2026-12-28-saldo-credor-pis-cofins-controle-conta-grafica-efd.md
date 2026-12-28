---
titulo: "Saldo de créditos de PIS e COFINS: como controlar o que sobra e conciliar com a EFD-Contribuições"
titulo_seo: "Saldo de PIS e COFINS: concilie com a EFD"
resumo: Quando o crédito de PIS e COFINS supera o débito, o saldo passa para o mês seguinte. Veja como montar um controle próprio do saldo, conciliar com a EFD-Contribuições e evitar surpresas na compensação.
data: 2026-12-28
categoria: PIS e COFINS
tags: [PIS, COFINS, EFD-Contribuições, não cumulatividade, crédito, Lucro Real, saldo credor, recuperação de créditos]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Receita Federal, EFD-Contribuições | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - As fontes oficiais de legislação (Planalto) não puderam ser abertas na rede desta execução; o texto foi escrito de forma geral, sem citar número de parágrafo
  - Confirmar no Guia Prático da EFD-Contribuições vigente como o saldo de crédito de períodos anteriores é informado na apuração (registros do bloco M) e quais campos exigem conciliação
  - Confirmar na legislação e na orientação da Receita Federal as hipóteses em que o saldo credor pode ser compensado ou ressarcido (em geral, ligado a receitas de exportação e outras situações específicas), pois o texto não afirma que todo saldo pode ser pedido em dinheiro
  - O exemplo numérico é ilustrativo e não representa nenhuma empresa real
faq:
  - O saldo de crédito de PIS e COFINS vence? | Em regra o saldo pode ser aproveitado nos meses seguintes, contra débitos das próprias contribuições, mas o direito ao crédito e os prazos de aproveitamento dependem da legislação e da orientação da Receita Federal. Confirme o marco aplicável ao seu caso.
  - Todo saldo credor pode ser compensado com outros tributos ou devolvido? | Não necessariamente. A possibilidade depende da origem do crédito (por exemplo, atividades com receitas que a lei admite para ressarcimento) e do procedimento exigido. Confirme com o contador antes de transmitir qualquer pedido.
  - Preciso de controle fora da EFD-Contribuições? | Na prática, sim. A escrituração mostra o saldo, mas um controle próprio, mês a mês, ajuda a achar divergências e a sustentar o crédito em uma intimação.
---

O fechamento do mês mostra crédito maior que o débito, e o saldo vai para o mês seguinte. Meses depois, ninguém sabe dizer de onde veio aquele saldo, se ele bate com a escrituração e quanto dele já foi usado. Quando o fisco pede a memória do crédito, a empresa tem o número, mas não o caminho.

## O que é o saldo e por que ele precisa de controle

No regime não cumulativo, a empresa desconta do PIS e da COFINS devidos os créditos permitidos pelas Leis 10.637/2002 e 10.833/2003 (art. 3º de cada uma). Se os créditos superam o débito do mês, sobra saldo. Esse saldo acumula e se mistura com créditos de períodos diferentes, de origens diferentes (insumos, energia, aluguéis, depreciação de bens do ativo, entre outros).

Sem controle, três problemas aparecem com frequência:

- o saldo da EFD-Contribuições não bate com a contabilidade;
- uma retificação de um mês antigo muda todos os saldos seguintes e ninguém recalcula;
- um pedido de compensação usa um crédito que, depois de revisado, é menor do que o informado.

## Como montar o controle

Uma planilha ou um relatório do ERP, uma linha por mês e por contribuição, com as colunas:

| Coluna | O que registra |
|---|---|
| Saldo inicial | Saldo final do mês anterior |
| Créditos apurados no mês | Total dos créditos, por tipo (insumos, energia, aluguel, ativo) |
| Débito do mês | Contribuição devida sobre as receitas |
| Crédito utilizado | O que foi descontado do débito |
| Outras utilizações | Compensações realizadas, com o número do PER/DCOMP |
| Saldo final | Saldo inicial + créditos - utilizações |

O controle por tipo de crédito ajuda quando é preciso refazer parte da base (por exemplo, retirar um tipo de despesa depois de uma revisão).

## Exemplo numérico (ilustrativo)

Uma empresa hipotética no Lucro Real, em um mês qualquer e olhando apenas a COFINS:

| Item | Valor (R$) |
|---|---|
| Saldo inicial | 40.000 |
| Créditos apurados no mês | 30.000 |
| Crédito utilizado contra o débito do mês | 25.000 |
| Saldo final | 45.000 |

As contas foram refeitas em Python: 40.000 + 30.000 - 25.000 = 45.000. Se uma revisão reduzir os créditos do mês de 30.000 para 24.000, o saldo final cai para 39.000, e os saldos dos meses seguintes precisam ser recalculados em cascata.

## Conciliação com a EFD-Contribuições

Todo mês, confira:

1. **Saldo informado** na apuração da EFD-Contribuições x saldo do controle.
2. **Total de créditos** por tipo x relatórios do ERP e razão contábil. Veja a [conciliação da EFD-Contribuições com a contabilidade e a DCTF](/conciliar-efd-contribuicoes-contabilidade-dctf/).
3. **Utilizações** x PER/DCOMP transmitidos, pelo número de cada pedido.
4. **Retificações:** quando a escrituração de um mês é retificada, refaça os meses seguintes. Veja os cuidados de [retificação de SPED na recuperação de créditos](/retificacao-sped-recuperacao-creditos/).

## O que fazer agora

1. Monte a planilha de saldos dos últimos 12 meses, por contribuição.
2. Compare o saldo final de cada mês com o informado na EFD-Contribuições.
3. Marque as divergências e identifique a causa (retificação, lançamento manual, mudança de ERP).
4. Relacione os PER/DCOMP transmitidos e confira se cada um usou crédito com saldo comprovado. Veja a [memória de cálculo do crédito](/memoria-calculo-credito-pis-cofins-conciliar-sped-dcomp/).
5. Antes de qualquer pedido de compensação ou ressarcimento, confirme com o contador a origem do saldo e a base legal.
