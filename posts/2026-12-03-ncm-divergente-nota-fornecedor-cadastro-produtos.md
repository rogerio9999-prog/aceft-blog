---
titulo: "NCM da nota do fornecedor diferente do seu cadastro: quem está certo e o que fazer"
titulo_seo: "NCM do fornecedor diferente da sua: o que fazer"
resumo: Quando o NCM do XML de entrada não bate com o cadastro do produto, a dúvida vira risco de IPI, ICMS-ST e crédito de PIS e COFINS. Veja como investigar, decidir e documentar.
data: 2026-12-03
categoria: Classificação Fiscal
tags: [NCM, classificação fiscal, cadastro de produtos, IPI, Sistema Harmonizado, PIS, COFINS]
fontes:
  - Receita Federal, classificação fiscal de mercadorias | https://www.gov.br/receitafederal/pt-br
  - Decreto nº 11.533/2023 (TEC e NCM) | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11533.htm
  - Organização Mundial das Aduanas, Sistema Harmonizado | https://www.wcoomd.org
faq:
  - Posso simplesmente adotar o NCM que o fornecedor colocou na nota? | Não é prudente. A classificação correta é a que decorre das regras do Sistema Harmonizado para o produto, e o erro do fornecedor pode refletir no seu crédito e no seu cadastro.
  - Divergência de NCM entre fornecedor e cliente sempre gera autuação? | Não. Depende de a diferença alterar tributo, crédito ou obrigação acessória. O ponto é ter análise documentada e corrigir o que tiver reflexo.
  - Quando vale a pena fazer consulta de classificação? | Quando a dúvida persiste após a análise técnica e o impacto financeiro justifica segurança maior, como em produto de alto volume.
checagem:
  - Os exemplos de classificação e as alíquotas citadas são ilustrativos e não substituem a análise do produto concreto
  - O texto não afirma como a responsabilidade pelo erro de classificação se divide entre fornecedor e adquirente; essa conclusão depende do tributo e da norma aplicável
  - A não geração de crédito de PIS e COFINS sobre revenda de produtos monofásicos é tratada como regra geral (em regra); confirmar o enquadramento do produto na lista e na legislação vigente
  - Confirmar a referência normativa atual da NCM e da TEC e a versão do Sistema Harmonizado em vigor
---

O XML da nota de entrada chega com um NCM. O cadastro do ERP tem outro. O sistema emite um alerta que ninguém lê e a compra segue. Meses depois, a empresa descobre que esse NCM mudava a alíquota de IPI, o enquadramento no ICMS-ST ou o direito a crédito de PIS e COFINS.

Divergência de NCM não é detalhe de cadastro. É sinal de que alguém classificou errado, e nem sempre é o fornecedor.

## Onde a divergência aparece

- **XML de entrada** com NCM diferente do cadastro do item.
- **Fornecedores diferentes** vendendo o mesmo produto com NCMs distintos.
- **Entrada e saída**: a empresa compra com um NCM e vende o mesmo item com outro.
- **Importação**: o NCM da declaração difere do que o fornecedor nacional usa para o similar.

Cruzar o XML com o cadastro, item a item, costuma revelar dezenas de casos num único mês.

## Por que importa

O NCM alimenta vários cálculos e obrigações:

| Onde o NCM aparece | Possível reflexo da divergência |
|---|---|
| IPI | Alíquota ou tratamento diferente na saída industrial e no crédito |
| ICMS-ST | Produto dentro ou fora da substituição tributária, com CEST associado |
| PIS e COFINS | Produto monofásico, com alíquota zero ou tributado, o que muda o crédito |
| SPED | Cadastro de itens (registro 0200) que não bate com o documento |
| Reforma Tributária | Cadastro-base para classificação do IBS e da CBS |

O NCM errado raramente fica isolado: ele se espalha por vários campos.

## Quem está certo?

Nenhum dos dois, até que alguém classifique. A decisão deve seguir a lógica do Sistema Harmonizado: as Regras Gerais de Interpretação, as Notas de Seção e de Capítulo e as Notas Explicativas. O post sobre [NESH e classificação](/nesh-notas-explicativas-sistema-harmonizado-classificacao/) mostra como usar essas referências, e o sobre [regras gerais de interpretação](/regras-gerais-interpretacao-sistema-harmonizado/) explica a ordem de aplicação.

O fornecedor pode ter errado, pode ter classificado o produto de outra forma (por exemplo, como conjunto, e não como peça) ou pode usar uma versão desatualizada da tabela. O cadastro da própria empresa também pode ser herança de um erro antigo.

## Exemplo ilustrativo

Valores fictícios. Uma distribuidora compra R$ 200.000,00 por mês de um produto que revende. No cadastro, o item está num NCM de produto tributado normalmente; o fornecedor emite com NCM de produto sujeito à tributação concentrada (monofásica) de PIS e COFINS. A distribuidora toma crédito de 9,25% (PIS e COFINS somados) com base no cadastro.

- Crédito mensal apropriado: R$ 200.000,00 x 9,25% = R$ 18.500,00.
- Em 12 meses: R$ 222.000,00.

Se o enquadramento correto for o monofásico, em regra a revenda desse produto não dá direito a esse crédito, e a empresa apropriou valor que a fiscalização pode glosar, com juros e multa. Se o cadastro estiver certo e o fornecedor errado, o problema é dele, mas a empresa ainda precisa documentar a análise. O exemplo mostra por que a divergência tem de ser investigada antes do próximo fechamento.

## Passo a passo para tratar a divergência

1. **Gere o relatório.** Compare o NCM do XML com o do cadastro, por item e por fornecedor.
2. **Priorize pelo impacto.** Valor comprado, produtos com IPI, ST ou regime monofásico vêm primeiro.
3. **Reúna o produto.** Ficha técnica, composição, função, fotos, catálogo.
4. **Classifique pelo Sistema Harmonizado** e registre o raciocínio: regra aplicada e nota usada.
5. **Contate o fornecedor** com a análise e peça a justificativa dele.
6. **Atualize o cadastro** e a regra fiscal no ERP, com data e responsável.
7. **Corrija os períodos afetados.** Se houve efeito em crédito, retifique a escrituração conforme o prazo e o procedimento de cada obrigação.
8. **Se a dúvida persistir**, avalie a [consulta de classificação à Receita Federal](/consulta-classificacao-fiscal-receita-federal/).

Para organizar o cadastro como um todo, veja o post sobre [revisão do cadastro de produtos e NCM](/classificacao-fiscal-ncm-revisao-cadastro-produtos/).

## Como evitar que volte

- Bloquear a entrada de itens novos sem NCM validado por alguém da área fiscal.
- Manter uma tabela de **de-para** com justificativa por item.
- Registrar a versão do Sistema Harmonizado vigente quando a tabela mudar.
- Revisar periodicamente os itens de maior valor ou de risco.

## O que fazer agora

1. Exporte os XMLs de entrada dos últimos 12 meses com NCM, fornecedor e valor.
2. Compare com o cadastro e liste as divergências por impacto financeiro.
3. Separe os itens com IPI, ICMS-ST ou tributação monofásica no topo da fila.
4. Documente a classificação adotada em cada caso, com ficha técnica.
5. Verifique se as divergências já afetaram créditos ou a escrituração do SPED.
