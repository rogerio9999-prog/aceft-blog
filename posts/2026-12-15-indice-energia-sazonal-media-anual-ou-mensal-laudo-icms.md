---
titulo: "Produção sazonal e crédito de ICMS da energia: índice único do ano ou índice por mês no laudo?"
titulo_seo: "Laudo de energia sazonal: índice anual ou mensal?"
resumo: A fábrica muda de ritmo ao longo do ano e o consumo de energia fora do processo não muda junto. Veja como pensar o índice do laudo quando a sazonalidade distorce a média e o que documentar para defendê-lo.
data: 2026-12-15
categoria: Laudos Técnicos
tags: [laudo técnico, energia elétrica, crédito de ICMS, índice de aproveitamento, ICMS, Minas Gerais]
fontes:
  - Lei Complementar nº 87/1996 (Lei Kandir), arts. 20 e 33 | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm
  - Secretaria de Estado de Fazenda de Minas Gerais, legislação tributária | https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/
  - Regulamento do ICMS de Minas Gerais (RICMS/MG 2023, Decreto nº 48.589/2023) | https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/ricms_2023_seco/regulamento2023_1.html
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; o texto evita citar número de artigo, alíquota ou prazo
  - Confirmar na legislação de cada estado se o índice de aproveitamento pode ser mensal, trimestral ou anual, e como deve ser informado ao fisco (em Minas Gerais, conferir o RICMS/MG 2023)
  - Confirmar se o estado exige que o laudo seja refeito ou apenas atualizado quando o índice é recalculado por período
  - Os números do exemplo são ilustrativos (kWh e crédito hipotéticos) e foram recalculados com Python
faq:
  - O índice do laudo precisa ser igual todos os meses? | Depende do estado e do laudo. A regra de cada estado define se o índice é fixo por período ou se pode variar. O que vale em qualquer caso é que o percentual reflita o consumo real do processo produtivo.
  - Safra e sazonalidade mudam o índice? | Mudam quando alteram a proporção entre o consumo do processo e o consumo fora dele. Se tudo cresce junto, o percentual tende a ficar estável. Se só a parte produtiva oscila, o índice anual pode distorcer o crédito.
  - Quem calcula o índice por mês precisa de medição mensal? | Em regra, sim: sem dados mensais do consumo produtivo e do consumo total, o índice mensal vira estimativa. Medidores por setor ajudam a sustentar o cálculo.
---

A empresa fecha o ano com um índice único no laudo de energia e aplica o mesmo percentual em todos os meses. Na entressafra, a linha produtiva roda pela metade e o escritório, a iluminação e a climatização continuam consumindo quase o mesmo. O percentual que parecia certo na média passa a não representar nenhum mês em particular. O risco aparece nos dois sentidos: crédito a mais na baixa produção, ou crédito deixado de aproveitar na alta.

## O que o índice mede

No ICMS da energia elétrica, o crédito do estabelecimento industrial depende de a energia ser consumida no processo produtivo. O laudo técnico separa o consumo produtivo do consumo que não gera crédito (área administrativa, refeitório, iluminação externa e outros usos) e chega a um percentual: o índice de aproveitamento. Esse percentual é aplicado ao ICMS destacado nas faturas do período.

A regra de crédito é estadual. A Lei Complementar 87/1996 dá a base nacional, e cada estado regulamenta como o índice é apurado, informado e atualizado. Em Minas Gerais, a referência é o RICMS/MG e as orientações da Secretaria de Fazenda. Antes de adotar qualquer critério, confira a regra do seu estado.

## Quando a média anual distorce

O índice anual funciona bem quando a parte produtiva e a parte não produtiva variam na mesma proporção. Isso acontece, por exemplo, em fábricas com demanda estável. Em atividades sazonais, como beneficiamento de safra, a linha produtiva liga e desliga e o consumo fixo permanece.

Veja um exemplo ilustrativo, com números inventados:

| Mês | Consumo total (kWh) | Consumo produtivo (kWh) | Índice do mês |
|---|---|---|---|
| Entressafra | 80.000 | 60.000 | 75% |
| Intermediário | 100.000 | 78.000 | 78% |
| Safra | 120.000 | 96.000 | 80% |

O consumo produtivo somado é de 234.000 kWh, sobre 300.000 kWh totais: índice agregado de 78%. Considere um ICMS de energia de R$ 18.000,00 em cada mês (valor hipotético). Aplicando o índice mensal, o crédito de cada mês seria de R$ 13.500,00, R$ 14.040,00 e R$ 14.400,00. Aplicando 78% em todos, o crédito seria de R$ 14.040,00 em cada mês.

A diferença nos extremos: na entressafra, o índice único dá R$ 540,00 a mais (R$ 14.040,00 contra R$ 13.500,00 pelo índice do mês); na safra, dá R$ 360,00 a menos (R$ 14.040,00 contra R$ 14.400,00). Parece pouco, mas em um estabelecimento com contas grandes e variação forte, o efeito cresce e é exatamente o tipo de ponto que a fiscalização compara.

## Índice anual ou mensal: como decidir

Não existe resposta única. O caminho prático é:

- **Ler a regra do estado.** Alguns regulamentos tratam o índice como um percentual fixado por período; outros admitem recálculo conforme o laudo. O que o laudo adota precisa ser compatível com a regra local.
- **Medir a variação.** Compare o índice de cada mês com o agregado. Se a diferença for pequena, o índice único é defensável. Se for relevante, avalie índices por período.
- **Ter dados que sustentem o cálculo.** Índice mensal exige consumo produtivo e total por mês. Medidores por setor e o histórico das faturas são a base. Sem isso, o cálculo vira estimativa e perde força na defesa.
- **Registrar a metodologia.** O laudo deve dizer como o índice foi obtido, com quais medições, em que período e o que faz o percentual ser revisto.

## Cuidados com a prova

Seja qual for a escolha, o laudo precisa mostrar o raciocínio. Inclua o diagrama unifilar, a lista de cargas por setor, as medições e o registro fotográfico dos equipamentos. Veja como organizar isso em [registro fotográfico no laudo](/registro-fotografico-laudo-tecnico-prova/) e quando atualizar o documento em [quando refazer o laudo de energia](/quando-refazer-laudo-energia-mudanca-processo-icms/).

Se a empresa tem mais de um estabelecimento, cada um tem o seu índice: veja [laudo de energia com várias filiais](/laudo-energia-varias-filiais-indice-por-estabelecimento/).

## O que fazer agora

- Separe as faturas de energia dos últimos 12 meses do estabelecimento.
- Levante, mês a mês, o consumo total e o consumo produtivo (medidores por setor ou memória de cálculo do laudo).
- Calcule o índice de cada mês e compare com o índice adotado hoje.
- Confira na legislação do seu estado como o índice deve ser apurado e informado.
- Se a variação for relevante, peça a revisão do laudo antes de uma intimação.
- Guarde o laudo, as medições e a metodologia junto da escrituração da EFD ICMS/IPI.
