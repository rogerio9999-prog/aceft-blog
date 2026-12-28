---
titulo: "NCM por família de produtos ou por item? O risco de classificar variações com o mesmo código"
titulo_seo: "NCM por família de produtos ou por item?"
resumo: Produtos de uma mesma linha podem ter NCMs diferentes conforme material, forma ou uso. Veja como estruturar o cadastro, testar uma amostra e evitar erro em série na nota fiscal.
data: 2026-12-22
categoria: Classificação Fiscal
tags: [NCM, classificação fiscal, cadastro de produtos, ERP, IPI, ICMS, PIS, COFINS, Reforma Tributária]
fontes:
  - Receita Federal, Nomenclatura Comum do Mercosul (NCM) e Tarifa Externa Comum | https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias
  - Receita Federal, Tabela de Incidência do IPI (TIPI) | https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/legislacao/documentos-e-arquivos/tipi
  - Receita Federal, orientação tributária e SPED | https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/sped-sistema-publico-de-escrituracao-digital
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar os links, que podem mudar de endereço
  - O texto não cita códigos de NCM nem alíquotas específicas de propósito; a classificação de cada produto deve ser confirmada na NCM, na TIPI e nas Notas Explicativas vigentes
  - Confirmar com o fiscal da empresa se algum produto da amostra tem classificação já definida em consulta ou em decisão administrativa
  - Os números do exemplo são ilustrativos e não representam nenhuma empresa real
faq:
  - Posso usar uma NCM única para toda a linha de produtos? | Só se todos os itens da linha, de fato, se enquadrarem no mesmo código. Material, forma, função e composição podem levar a NCMs diferentes dentro da mesma linha.
  - O erro de NCM em uma variação afeta só aquele item? | Afeta todas as notas emitidas com o código errado. Por isso o erro de cadastro vira erro em série e pode atingir IPI, ICMS, PIS e COFINS e, no futuro, a classificação para IBS e CBS.
  - Como saber se o cadastro precisa de revisão? | Uma amostra por família, conferida contra a ficha técnica e a nomenclatura, mostra rapidamente se há divergência. Veja o post sobre saneamento do cadastro no ERP.
---

A empresa cadastra um produto novo no ERP copiando o anterior da mesma linha. Muda a cor, o tamanho, o material de uma peça e o resto do cadastro vem junto, inclusive o NCM. Se a variação mudou o enquadramento, o erro se repete em cada nota emitida. Esse é um dos caminhos mais comuns para o erro de classificação em série.

## Por que variações da mesma família podem ter NCMs diferentes

A NCM classifica a mercadoria pelo que ela **é**: material constitutivo, forma, função, grau de acabamento. Uma "família" comercial (a linha de um catálogo) não é uma categoria da nomenclatura. Dentro de uma linha, é comum encontrar:

- **material diferente**, que muda de capítulo ou de posição;
- **forma de apresentação diferente** (a peça avulsa, o conjunto, o kit);
- **função específica**: a peça é parte de uma máquina determinada ou é de uso geral;
- **grau de processamento** (bruto, semiacabado, acabado).

Cada fator pode alterar a classificação, e com ela IPI, ICMS (inclusive o regime de substituição tributária, que depende da NCM e do estado), PIS e COFINS (alíquota zero, monofásico) e, na Reforma Tributária, o enquadramento para IBS e CBS. Veja [como classificar na prática](/ncm-o-que-e-como-classificar/) e [os reflexos da NCM em PIS e COFINS](/ncm-reflexos-pis-cofins-aliquota-zero-monofasico/).

## Cadastro por família ou por item?

Não existe resposta única. O que funciona é separar o que é igual do que é diferente.

| Situação | Estrutura sugerida |
|---|---|
| Variação só de cor, embalagem ou tamanho, sem mudar material nem função | Um NCM para a família, com os itens herdando |
| Variação de material ou composição | NCM definida por item, com conferência individual |
| Peça que pode ser de uso geral ou específico de máquina | Classificar pela função real do item e documentar o critério (veja [peça ou parte de máquina](/peca-ou-parte-de-maquina-classificacao-ncm-secao-xvi/)) |
| Kit ou conjunto vendido junto | Analisar o conjunto como produto próprio (veja [kits e conjuntos](/kit-conjunto-venda-classificacao-ncm-ipi-icms-pis-cofins/)) |

A regra prática: **herdar o NCM da família só quando a ficha técnica prova que o que mudou não afeta a classificação**. Em caso de dúvida, o item ganha análise própria.

## Como testar o cadastro com uma amostra

Em vez de revisar todos os itens de uma vez, comece por uma amostra e use o resultado para decidir a profundidade da revisão.

1. Liste as famílias e quantos itens cada uma tem.
2. Sorteie itens de cada família, priorizando as de maior faturamento.
3. Para cada item, confira a ficha técnica, a descrição na nota e a NCM cadastrada, contra a nomenclatura e a TIPI vigentes.
4. Registre o tipo de divergência: material, função, desatualização da tabela ou cópia de cadastro.
5. Se a taxa de divergência for relevante, amplie a revisão.

### Exemplo numérico ilustrativo

Valores inventados. O cadastro tem 1.200 itens ativos. A empresa revisa uma amostra de 10%:

- Amostra: 1.200 x 10% = **120 itens**.
- Divergências encontradas: 9 itens.
- Taxa na amostra: 9 / 120 = **7,5%**.
- Se a taxa se repetisse no cadastro todo, o número estimado seria 1.200 x 7,5% = **90 itens**.

Essa extrapolação é só um indicador de tamanho do problema, não uma conclusão estatística. A decisão correta é ampliar a revisão para as famílias onde as divergências se concentraram e verificar, item a item, as notas já emitidas com o código errado. Veja também [saneamento do cadastro no ERP](/saneamento-cadastro-produtos-erp-ncm/).

## O que fazer quando se acha NCM errada

- **Corrigir no cadastro** e documentar a data e o motivo da mudança.
- **Medir o passado.** Levantar as notas emitidas e recebidas com o código errado nos últimos cinco anos e estimar o efeito em IPI, ICMS e PIS/COFINS (para mais ou para menos).
- **Avaliar a necessidade de retificar** obrigações acessórias, conforme o caso. Veja [os riscos do erro de classificação](/erro-classificacao-ncm-riscos/).
- **Consultar** quando a dúvida for real. Veja a [consulta de classificação à Receita Federal](/consulta-classificacao-fiscal-receita-federal/).

## Controles que evitam o erro em série

- Campo de "critério de classificação" no cadastro, com referência à ficha técnica.
- Aprovação do fiscal para todo cadastro novo que copia item existente.
- Revisão periódica após mudanças da tabela (veja [preparar o cadastro para a revisão do Sistema Harmonizado](/revisao-sistema-harmonizado-preparar-cadastro-ncm/)).
- Relatório mensal de notas emitidas com NCM alterada ou de itens sem ficha técnica.

## O que fazer agora

- Liste as cinco famílias de maior faturamento e quantas variações cada uma tem.
- Separe as variações que mudam material, forma ou função das que mudam só cor e tamanho.
- Confira uma amostra de cada família contra a ficha técnica e a nomenclatura.
- Registre as divergências por tipo e priorize a correção das de maior volume de notas.
- Defina quem aprova o NCM de cada cadastro novo daqui para frente.
