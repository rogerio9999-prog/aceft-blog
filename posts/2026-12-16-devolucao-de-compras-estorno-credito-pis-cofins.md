---
titulo: "Devolução de compras: quando a empresa deve estornar o crédito de PIS e COFINS"
titulo_seo: "Devolução de compra: estorno de PIS e COFINS"
resumo: Mercadoria devolvida ao fornecedor desfaz a compra. Se o crédito de PIS e COFINS foi tomado e não for estornado, a empresa se expõe a glosa. Veja a regra, o exemplo e a escrituração.
data: 2026-12-16
categoria: PIS e COFINS
tags: [PIS, COFINS, não cumulatividade, crédito, EFD-Contribuições, Lucro Real, glosa]
fontes:
  - Lei nº 10.637/2002, art. 3º (PIS não cumulativo) | https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm
  - Lei nº 10.833/2003, art. 3º (COFINS não cumulativa) | https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833compilado.htm
  - Guia Prático da EFD-Contribuições, portal do SPED | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital/efd-contribuicoes
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; o texto foi escrito de forma geral, sem citar número de inciso ou parágrafo
  - Confirmar no Guia Prático da EFD-Contribuições o registro e o código usados para o ajuste de crédito por devolução de compra
  - Confirmar a regra quando a devolução ocorre em período posterior ao da compra (estorno no mês da devolução ou ajuste do período original)
  - Alíquotas de 1,65% (PIS) e 7,6% (COFINS) do regime não cumulativo geral usadas no exemplo: confirmar nas leis acima
  - O exemplo numérico é ilustrativo
faq:
  - Devolvi a mercadoria ao fornecedor. Preciso estornar o crédito? | Em regra sim, se o crédito foi tomado sobre aquela compra. A devolução desfaz a aquisição, e o crédito deixa de ter fundamento na proporção devolvida.
  - Devolução parcial gera estorno parcial? | Sim. O estorno acompanha a proporção devolvida, com base no valor que serviu de base do crédito.
  - Quem está no Lucro Presumido precisa se preocupar? | Em regra não, porque o regime cumulativo não admite créditos. O ajuste, se houver, ocorre em outro ponto da apuração.
---

A empresa comprou um lote, tomou o crédito de PIS e COFINS e, três semanas depois, devolveu parte da mercadoria por defeito. A nota de devolução saiu, o fornecedor creditou o valor, e o fiscal ficou com o crédito original intacto na EFD-Contribuições. Esse crédito não tem mais fundamento, e é exatamente o tipo de inconsistência que o cruzamento de notas de entrada e de saída encontra.

## A lógica da regra

No regime não cumulativo, o crédito nasce da aquisição de bens e serviços tributados. Se a compra é desfeita, total ou parcialmente, o crédito sobre a parte desfeita deixa de existir. Por isso a devolução de compra pede **estorno do crédito** na proporção devolvida.

O raciocínio é o espelho do que ocorre na [devolução de vendas](/devolucao-de-vendas-credito-pis-cofins/): lá, a empresa pode ter um crédito; aqui, precisa reverter o que tomou.

## Onde o erro acontece

- **Devolução em período diferente da compra.** O crédito está em um mês e a devolução em outro, e ninguém liga os dois.
- **Nota de devolução sem referência à nota original.** O sistema não consegue reverter o crédito.
- **Devolução parcial.** O estorno é feito pelo total ou deixa de ser feito.
- **CFOP e CST de saída mal parametrizados.** A nota de devolução sai com CST que não alimenta o ajuste do crédito.
- **Troca de mercadoria.** A empresa trata como operação neutra, sem conferir o crédito da nota nova.

## Exemplo numérico ilustrativo

Os números são inventados e não representam nenhuma empresa. Uma empresa no Lucro Real comprou R$ 100.000,00 em mercadorias para revenda, tributadas no regime geral, e tomou o crédito com as alíquotas de 1,65% (PIS) e 7,6% (COFINS). Depois devolveu R$ 20.000,00.

| Item | Cálculo | Valor |
|---|---|---|
| Crédito de PIS tomado | R$ 100.000,00 × 1,65% | R$ 1.650,00 |
| Crédito de COFINS tomado | R$ 100.000,00 × 7,6% | R$ 7.600,00 |
| Estorno de PIS | R$ 20.000,00 × 1,65% | R$ 330,00 |
| Estorno de COFINS | R$ 20.000,00 × 7,6% | R$ 1.520,00 |
| Total a estornar | R$ 330,00 + R$ 1.520,00 | R$ 1.850,00 |

Sem o estorno, a empresa mantém R$ 1.850,00 de crédito indevido. Em um ano com muitas devoluções, o valor acumulado passa a ser relevante, e a diferença pode ser lançada pelo fisco com multa e juros.

## Como organizar

1. Peça ao TI um relatório de notas de devolução de compra do período, com a nota original referenciada.
2. Compare, nota por nota, o crédito tomado e o estornado.
3. Confira o CST usado na devolução e o código de ajuste na EFD-Contribuições.
4. Trate separadamente devolução, troca e desconto posterior: cada um tem efeito diferente.
5. Em períodos já encerrados, avalie [retificar a EFD-Contribuições](/denuncia-espontanea-retificar-efd-contribuicoes/) antes de qualquer fiscalização.

O ICMS tem regra própria, e ela varia por estado. A empresa deve conferir, na legislação do seu estado, como estornar o crédito de ICMS na devolução para o fornecedor.

## O que fazer agora

- Liste as devoluções de compra dos últimos 60 meses, com a nota de origem.
- Compare com os créditos apurados na EFD-Contribuições dos mesmos períodos.
- Corrija a parametrização do ERP para que a devolução reverta o crédito automaticamente.
- Documente o procedimento para a equipe de recebimento e de fiscal.
- Se houver estorno omitido, consulte o contador sobre a retificação.
