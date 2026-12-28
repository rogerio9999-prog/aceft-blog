---
titulo: "Perdas elétricas internas no laudo de energia: como tratar transformador e cabeamento no crédito de ICMS"
titulo_seo: "Perdas elétricas internas no laudo de energia"
resumo: A fatura mostra um consumo e os medidores internos mostram outro. A diferença (perdas na rede da fábrica) precisa de critério no laudo, ou o rateio do crédito de ICMS fica frágil na fiscalização.
data: 2026-12-07
categoria: Laudos Técnicos
tags: [laudo técnico, energia elétrica, crédito de ICMS, índice de aproveitamento, ICMS, medição]
fontes:
  - Lei Complementar nº 87/1996 (Lei Kandir), arts. 20 e 33 | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm
  - Secretaria de Estado de Fazenda de Minas Gerais, legislação do ICMS | https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/
checagem:
  - O texto não afirma que a legislação de algum estado trate expressamente das perdas elétricas internas; confirmar, no estado do cliente, se há norma ou orientação sobre o tema antes de adotar o critério proporcional
  - Confirmar na legislação do estado a forma de apurar o índice de aproveitamento da energia e o que ele exige em termos de medição
  - Confirmar a redação atual do art. 33 da LC 87/1996 sobre o crédito de energia e eventuais efeitos da Reforma Tributária
  - Todos os números do exemplo (kWh, ICMS da fatura, percentuais) são ilustrativos
faq:
  - A perda no transformador entra no consumo que gera crédito? | Depende do critério adotado no laudo e do entendimento do estado. O ponto é documentar como a perda foi tratada e por quê, em vez de deixá-la sem explicação na diferença entre a fatura e os medidores.
  - Preciso medir as perdas ou posso estimá-las? | Medir é mais seguro. Quando a medição não existe, a diferença entre o total da fatura e a soma dos medidores é a base mais objetiva, e o laudo deve explicar a metodologia.
  - O mesmo critério vale para todos os estados? | Não. O ICMS é estadual e a forma de apurar o aproveitamento da energia varia. Confira a norma do estado de cada estabelecimento.
---

O laudo fecha o consumo por setor: produção, utilidades, área administrativa. Quando alguém soma tudo e compara com a fatura, a conta não bate. Faltam alguns milhares de kWh. Esse resíduo é perda na rede interna: transformador, cabeamento, retificadores, fator de potência. Se o laudo não diz o que fez com ele, o fiscal pode escolher o critério que mais reduz o crédito.

## De onde vem a diferença

A concessionária mede a energia na entrada da unidade. A empresa mede, ou estima, o que cada setor consome depois disso. Entre os dois pontos há perdas físicas:

- **Transformadores:** parte da energia vira calor, mesmo em operação normal.
- **Cabeamento e barramentos:** perda por resistência, maior em cargas altas e em trechos longos.
- **Equipamentos de conversão:** retificadores e inversores têm rendimento inferior a 100%.
- **Cargas sem medidor:** iluminação, tomadas e pequenos equipamentos que ninguém mediu.

Nem tudo no resíduo é perda física. Parte costuma ser carga que não entrou no levantamento. Separar uma coisa da outra é parte do trabalho do laudo.

## Os critérios possíveis

Não existe um critério único aceito em todo estado. Os mais usados na prática são:

1. **Perda fora do cálculo:** o aproveitamento é calculado sobre o total da fatura, e a perda fica no denominador. É o critério mais conservador para o crédito.
2. **Perda rateada pelo consumo medido:** a diferença é distribuída entre os setores na proporção do que cada um consumiu. A perda do transformador atende todos os setores, então segue a mesma proporção.
3. **Perda alocada ao setor que a originou:** quando se consegue medir a perda de um ramal específico, ela vai para a área atendida por ele.

O laudo precisa escolher um, justificar a escolha e aplicá-la sempre da mesma forma. Trocar de critério a cada mês, conforme o que rende mais crédito, é o que desmonta a credibilidade do documento.

## Exemplo ilustrativo

Os números abaixo são inventados. A fatura do mês registra 100.000 kWh e ICMS de R$ 30.000,00 destacado. Os medidores internos mostram:

| Setor | kWh |
|---|---|
| Processo produtivo | 70.000 |
| Utilidades do processo (ar comprimido, água gelada) | 10.000 |
| Administrativo e iluminação predial | 12.000 |
| Soma medida | 92.000 |
| Diferença (perdas e cargas não medidas) | 8.000 |

Aplicando os dois critérios para a parte ligada à produção (processo mais utilidades, 80.000 kWh):

- **Critério 1 (perda no denominador):** 80.000 / 100.000 = 80%. Crédito: R$ 30.000,00 x 80% = R$ 24.000,00.
- **Critério 2 (perda rateada):** 80.000 / 92.000 = 86,96%. Crédito: R$ 30.000,00 x 86,96% = R$ 26.086,96.

A diferença no mês é de R$ 2.086,96. Em doze meses, sobe para cerca de R$ 25.000,00. Mas o critério 2 só se sustenta se a metodologia estiver explicada e a legislação do estado não o impedir. O número maior não vale mais do que o critério defensável.

## O que o laudo precisa mostrar

- A **memória de cálculo** da diferença entre fatura e medidores, mês a mês.
- A **justificativa técnica** do critério: por que a perda do transformador segue a proporção do consumo.
- A **separação** entre perda física e carga não medida, com levantamento das cargas que ficaram de fora.
- O **registro fotográfico** e a **identificação dos medidores**, com data de calibração, quando houver.
- A indicação do **estado** e da norma em que o critério se apoia.

O mesmo cuidado vale para a [submedição de energia por setor](/submedicao-energia-medidores-setor-laudo-icms/) e para o rateio de [ar comprimido, chiller e bombas](/laudo-energia-utilidades-industriais-ar-comprimido-chiller/), onde a diferença entre medido e estimado costuma aparecer.

## Cuidados

- Uma diferença grande e recorrente pode indicar medidor descalibrado, não perda. Investigue antes de ratear.
- O fator de potência baixo aumenta as perdas e pode gerar cobrança na fatura. Vale tratar o problema técnico, e não só o efeito fiscal.
- Não misture meses com critérios diferentes na mesma EFD sem registrar o motivo da mudança.

## O que fazer agora

1. Reúna as 12 últimas faturas e os registros dos medidores internos.
2. Calcule a diferença mês a mês e observe se ela é estável ou oscila.
3. Liste as cargas sem medidor e estime sua potência e horas de uso.
4. Verifique na legislação do estado do estabelecimento se há regra sobre o aproveitamento da energia.
5. Defina o critério por escrito antes de calcular o crédito, e leve a memória de cálculo ao laudo.
