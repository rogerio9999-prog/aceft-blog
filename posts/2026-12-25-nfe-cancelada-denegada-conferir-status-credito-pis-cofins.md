---
titulo: "NF-e cancelada ou denegada: conferir o status antes de tomar crédito de PIS e COFINS"
titulo_seo: "NF-e cancelada ou denegada: confira o crédito"
resumo: Nota cancelada depois da escrituração ou denegada pela Sefaz não sustenta crédito. Veja como cruzar o status das NF-e com a EFD-Contribuições e evitar glosa e estorno tardio.
data: 2026-12-25
categoria: PIS e COFINS
tags: [PIS, COFINS, Lucro Real, crédito, EFD-Contribuições, NF-e, fiscalização, não cumulatividade]
fontes:
  - Lei nº 10.637/2002 (PIS não cumulativo), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003 (COFINS não cumulativa), art. 3º | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm
  - Receita Federal, EFD-Contribuições | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar os links e o texto do art. 3º das Leis 10.637/2002 e 10.833/2003
  - Confirmar no Guia Prático da EFD-Contribuições como registrar documentos cancelados, denegados e inutilizados (código de situação do documento) e como retificar período já transmitido
  - Confirmar as alíquotas de 1,65% (PIS) e 7,6% (COFINS) do regime não cumulativo geral e se a empresa não está em regime específico
  - Confirmar no portal da NF-e as situações possíveis de uma nota (autorizada, cancelada, denegada) e os prazos de cancelamento, que o texto não detalha
  - O exemplo numérico é ilustrativo e não representa nenhuma empresa real
faq:
  - Nota cancelada ainda gera crédito de PIS e COFINS? | Não. Cancelada a nota, a operação não existe para efeitos fiscais, e o crédito tomado precisa ser revertido na competência correta.
  - O que é uma NF-e denegada? | É a nota cujo uso foi negado pela Sefaz por irregularidade do emitente ou do destinatário. Ela não autoriza a circulação nem sustenta crédito.
  - Como descobrir notas canceladas depois da escrituração? | Cruzando periodicamente o arquivo de notas escrituradas com a consulta de status no portal nacional da NF-e e com os eventos de cancelamento recebidos.
---

A empresa escritura a nota de compra no dia da entrada, toma o crédito de PIS e COFINS e fecha o mês. Dias depois, o fornecedor cancela a NF-e. Se ninguém avisa o fiscal, o crédito fica na EFD-Contribuições sem nota que o sustente. Cinco anos depois, uma malha ou uma fiscalização encontra a divergência.

## Por que isso acontece

O cancelamento é um evento do emitente. O destinatário nem sempre percebe, porque o XML original continua no sistema e, se o ERP não consulta o status periodicamente, a nota segue como válida nos registros internos. Há ainda o caso da nota denegada: o uso foi negado pela Sefaz e a nota não vale para circulação de mercadoria nem para crédito.

O crédito de PIS e COFINS no Lucro Real exige operação real, documento idôneo e enquadramento no art. 3º das Leis 10.637/2002 e 10.833/2003. Nota cancelada ou denegada falha no primeiro requisito.

## Exemplo numérico (ilustrativo)

Uma indústria hipotética escritura em um mês três compras de insumos, todas com direito ao crédito pelo regime não cumulativo:

| NF-e | Valor | Situação depois da escrituração |
|---|---|---|
| A | R$ 18.500 | autorizada |
| B | R$ 9.200 | cancelada pelo fornecedor |
| C | R$ 12.300 | autorizada |

- crédito tomado sobre R$ 40.000: R$ 660 de PIS + R$ 3.040 de COFINS = R$ 3.700;
- crédito devido sobre R$ 30.800 (A + C): R$ 2.849;
- crédito indevido: R$ 851.

Os valores foram conferidos em Python e são ilustrativos. A diferença parece pequena, mas se repete por meses, entre muitos fornecedores, e ainda pode vir com multa e juros se a correção for feita só após a fiscalização.

## Rotina de conferência

1. **Mensal, antes de fechar a EFD-Contribuições:** consultar o status de todas as NF-e de entrada que geram crédito. A maioria dos ERPs faz isso em lote.
2. **Eventos de cancelamento:** acompanhar os eventos recebidos pela empresa como destinatária e tratar os que chegam após o fechamento do mês.
3. **Notas denegadas:** bloquear o lançamento. Se a mercadoria chegou mesmo assim, o fornecedor precisa emitir novo documento válido.
4. **Cancelamento e devolução são coisas diferentes:** na devolução a operação existiu e o tratamento é outro. Veja [o estorno de crédito na devolução de compras](/devolucao-de-compras-estorno-credito-pis-cofins/).
5. **Período já transmitido:** se o crédito foi tomado em mês já enviado, avalie com o responsável a retificação da escrituração. Veja [a retificação de SPED e a denúncia espontânea](/denuncia-espontanea-retificar-efd-contribuicoes/).

## Pontos de atenção

- o mesmo erro costuma existir no ICMS (crédito sobre nota cancelada), com regras que variam por estado;
- a conferência de status deve guardar a data da consulta, como prova de diligência;
- a boa-fé do adquirente não elimina o estorno quando a nota é cancelada, mas ajuda a discutir penalidades;
- confira também a [qualidade do documento fiscal e do cadastro do fornecedor](/nota-servico-descricao-generica-credito-pis-cofins-prova/) como prova do crédito.

## O que fazer agora

- Extraia da EFD-Contribuições dos últimos meses a lista de NF-e de entrada com crédito.
- Cruze essa lista com o status atual de cada chave no portal nacional da NF-e.
- Separe as canceladas e denegadas e calcule o crédito indevido por período.
- Defina com o responsável fiscal como regularizar (estorno no mês corrente ou retificação).
- Passe a consultar o status das notas como etapa fixa do fechamento mensal.
