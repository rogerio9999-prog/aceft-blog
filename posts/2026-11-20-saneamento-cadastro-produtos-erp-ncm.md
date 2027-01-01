---
titulo: "Saneamento do cadastro de produtos no ERP: como corrigir NCM errada e dados fiscais sem parar a empresa"
titulo_seo: "Saneamento do cadastro de produtos no ERP"
resumo: O cadastro de produtos alimenta todas as notas fiscais. Veja um método em etapas para revisar NCM, CEST, origem e campos de IBS e CBS no ERP, com amostragem, priorização e controle de mudanças.
data: 2026-11-20
atualizado: 2027-01-01
redireciona_de: [classificacao-fiscal-ncm-revisao-cadastro-produtos]
categoria: Classificação Fiscal
tags: [cadastro de produtos, ERP, NCM, saneamento fiscal, Reforma Tributária]
fontes:
  - Receita Federal, NCM (estrutura e consulta pelo Sistema Classif) | https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/ncm
  - Receita Federal, Download e histórico da NCM | https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/download-ncm-nomenclatura-comum-do-mercosul
  - Portal da Conformidade Fácil (tabelas de classificação tributária do IBS e da CBS) | https://dfe-portal.svrs.rs.gov.br/CFF
  - Convênio ICMS nº 142/2018 (CEST) | https://www.confaz.fazenda.gov.br/legislacao/convenios/2018/CV142_18
  - Lei Complementar nº 214/2025 (IBS, CBS e Imposto Seletivo) | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm
  - Código Tributário Nacional (Lei nº 5.172/1966), art. 166 | https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm
checagem:
  - As alíquotas de IPI do exemplo (5% e 0%) são ilustrativas; conferir a TIPI vigente para o produto real
  - Os números do exemplo de amostragem são ilustrativos
  - Confirmar se o endereço da página de download da NCM no site da Receita continua ativo
faq:
  - O que acontece se a NCM do produto estiver errada? | O erro se repete em cada nota e pode mudar IPI, ICMS, PIS e COFINS. A empresa pode estar pagando a mais ou a menos. As duas situações pedem cálculo e análise antes de corrigir.
  - Posso usar a NCM do fornecedor ou do concorrente? | Serve para comparar, não para provar. Quem emite a nota responde pela classificação, que deve se apoiar na ficha técnica e nas notas explicativas.
  - Por onde começar a revisão do cadastro? | Pelos itens de maior faturamento e pelos que têm IPI, substituição tributária ou regime monofásico. Uma amostra técnica ajuda a medir o tamanho do problema.
---

> **Atualização de 1º/01/2027:** a cobrança da CBS e do Imposto Seletivo começa em **1º de março de 2027**, e não mais em janeiro. Até 28 de fevereiro de 2027, PIS, COFINS e IPI continuam sendo cobrados pelas regras atuais. O novo prazo vem de acordo homologado no STF, [confirmado pelo Ministério da Fazenda](https://www.gov.br/fazenda/pt-br/canais_atendimento/imprensa/notas-a-imprensa/2026/dezembro/pgfn-reafirma-seguranca-juridica-e-pleno-cumprimento-da-decisao-do-stf-sobre-o-cronograma-da-reforma-tributaria-do-consumo) e ainda sujeito a julgamento do Plenário. Onde o texto cita o início de 2027, considere essa data.

O cadastro de produtos é a peça mais subestimada do fiscal. Cada nota emitida copia dali a NCM, o CEST, a origem da mercadoria, a unidade e, a partir da Reforma, os códigos de situação e de classificação tributária do IBS e da CBS. Um erro no cadastro não fica parado: ele se repete automaticamente, todo dia, em todas as filiais. E quase sempre o cadastro foi montado aos poucos, por pessoas diferentes, copiando notas de fornecedores e itens parecidos.

Revisar tudo de uma vez costuma parar na primeira semana. O que funciona é um projeto em etapas, com prioridade e controle.

## O que uma NCM errada muda

A NCM tem oito dígitos: os seis primeiros vêm do Sistema Harmonizado e os dois últimos são do Mercosul. Ela não depende do nome comercial do produto, e sim da composição, da apresentação e da função. Um código errado pode afetar vários tributos ao mesmo tempo:

| Tributo | Como a NCM influencia |
|---|---|
| IPI | A alíquota está na TIPI, por código |
| ICMS | Pode definir substituição tributária ou benefício fiscal, conforme o estado |
| PIS e COFINS | Há regimes por código, como o monofásico e a alíquota zero |
| Importação | Define tributos e controles administrativos |
| IBS e CBS | Vários tratamentos diferenciados são definidos por NCM |

O erro pode fazer a empresa pagar a mais ou pagar a menos e ficar exposta. Os dois casos merecem revisão.

## Etapa 1: extrair e entender a base

Exporte do ERP todos os produtos ativos com, no mínimo:

- código interno, descrição e unidade;
- NCM, CEST, código de origem;
- tratamento de IPI, ICMS (incluindo ST) e PIS/COFINS parametrizado;
- volume de vendas e de compras dos últimos 12 meses;
- data de criação e de última alteração do cadastro.

Só essa extração já revela problemas: produtos sem NCM, NCM com menos de oito dígitos, códigos que deixaram de existir, descrições genéricas ("peça", "material diverso"), o mesmo produto cadastrado duas vezes com códigos diferentes.

## Etapa 2: testes automáticos

Antes de olhar item a item, rode testes que não exigem conhecimento do produto:

| Teste | O que revela |
|---|---|
| NCM existe na tabela vigente | Códigos extintos ou digitados errado |
| NCM de entrada x NCM de saída do mesmo item revendido | Divergência com o fornecedor |
| Mesma descrição com NCMs diferentes | Inconsistência de cadastro |
| NCM listada nos anexos de ST sem CEST, ou CEST sem NCM correspondente | Enquadramento de ST a revisar |
| NCM de regime monofásico ou alíquota zero de PIS/COFINS x parametrização do item | Tributação de PIS/COFINS incoerente |
| Alíquota de IPI parametrizada x TIPI | IPI destacado errado |

A tabela da NCM pode ser baixada no site da Receita Federal, e a TIPI atualizada também. O Convênio ICMS nº 142/2018 traz NCM e CEST dos segmentos de substituição tributária.

## Etapa 3: priorizar pelo risco

Nem todo item merece a mesma atenção. Uma matriz simples ajuda:

- **Prioridade 1**: itens fabricados ou revendidos de maior faturamento; itens com IPI diferente de zero; itens em ST; itens monofásicos ou com alíquota zero.
- **Prioridade 2**: insumos relevantes da produção, porque definem crédito.
- **Prioridade 3**: materiais de uso e consumo e itens de baixo giro.

## Etapa 4: amostragem para dimensionar

Antes de mobilizar equipe, uma amostra mostra o tamanho do problema.

### Exemplo ilustrativo

Uma empresa tem 5.000 itens ativos. Uma amostra de 200 itens, revisados tecnicamente, encontra 30 com NCM incorreta.

| Item | Valor |
|---|---|
| Taxa de erro na amostra | 30 ÷ 200 = 15% |
| Estimativa de itens com erro na base | 5.000 × 15% = 750 itens |

Esse número não substitui a revisão, mas ajuda a definir prazo, equipe e se vale começar pelos itens de prioridade 1. Se a amostra for feita só com itens de alto giro, a taxa não vale para a base inteira. Separe amostras por família ou por prioridade.

## Etapa 5: revisão técnica com memorial

Para os itens priorizados, a revisão segue o roteiro de classificação: entender o produto, ler as Notas de Seção e de Capítulo, aplicar as Regras Gerais de Interpretação e consultar a Nesh. Reúna antes a ficha técnica: composição, medidas, finalidade, processo de fabricação e embalagem. Comparar com o fornecedor ou o concorrente ajuda a achar divergências, mas não prova que o código está certo. Em dúvida real, existe a [consulta de classificação à Receita Federal](/consulta-classificacao-fiscal-receita-federal/). O post sobre [o que é a NCM e como classificar](/ncm-o-que-e-como-classificar/) detalha o método. Para peças e materiais do almoxarifado, as Notas da Seção XVI pesam muito, como explicado em [classificação de peças de reposição](/classificacao-fiscal-materiais-industriais-pecas/).

Cada decisão vai para um memorial: produto, código anterior, código novo, fundamento, responsável e data.

## Etapa 6: controle de mudanças no ERP

Trocar a NCM no cadastro parece simples, mas tem efeitos:

- **Data de vigência.** A correção vale a partir de quando? Notas anteriores com o código antigo continuam no SPED e podem exigir análise do passado.
- **Parametrização tributária.** Mudar a NCM pode mudar IPI, ST e PIS/COFINS. O item precisa ser reparametrizado junto.
- **Integrações.** E-commerce, força de vendas e sistemas de clientes podem ter o código replicado.
- **Permissão de edição.** Quem pode criar e alterar NCM? Sem controle de acesso, o cadastro volta a degradar.

## Etapa 7: o passado

Se a revisão encontra erro que gerou tributo a menor, a empresa decide com o contador como regularizar. Se encontra tributo pago a maior, há um potencial de recuperação dos últimos cinco anos, que depende de retificações e de pedido formal. Os dois lados devem ser quantificados antes de qualquer decisão.

Exemplo ilustrativo: um fabricante vende R$ 2.000.000,00 por mês de um produto classificado em código com IPI de 5%. A análise técnica mostra que o código correto tem alíquota de 0%.

| Item | Valor |
|---|---|
| IPI com o código antigo (5%) | R$ 100.000,00 por mês |
| IPI com o código correto (0%) | R$ 0,00 |
| Diferença | R$ 100.000,00 por mês |

O exemplo mostra a escala do efeito, não promete valor. Reaver o IPI destacado na nota tem requisitos próprios, porque o imposto foi cobrado do cliente (CTN, art. 166). E, se o código correto tivesse alíquota maior, a mesma conta seria um passivo.

## O cadastro e a Reforma Tributária

A NF-e já tem os campos de Código de Situação Tributária (CST) e de Código de Classificação Tributária (cClassTrib) do IBS e da CBS. O Portal da Conformidade Fácil, mantido pelas administrações tributárias, publica as tabelas e tem um assistente que relaciona NCM e classificação tributária. Para a maioria dos produtos, o código de classificação depende da NCM certa: cesta básica, insumos agropecuários, dispositivos médicos e outros regimes da Lei Complementar nº 214/2025 são definidos por código NCM/SH.

Corrigir agora é mais barato do que corrigir com o ERP já parametrizado para a CBS, que passa a substituir o PIS e a COFINS em março de 2027.

## O que fazer agora

1. Exporte a base de produtos com os campos fiscais e o volume de movimentação.
2. Rode os testes automáticos da tabela acima e conte as inconsistências.
3. Separe os 20 produtos de maior receita e reúna as fichas técnicas para a primeira rodada.
4. Faça uma amostra técnica por família para dimensionar o trabalho.
5. Defina a matriz de prioridade e um cronograma por etapas.
6. Estabeleça regra de permissão e de memorial para toda criação ou alteração de NCM no ERP.
