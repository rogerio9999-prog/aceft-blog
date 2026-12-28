---
titulo: "Cadastro mestre do imobilizado: os campos mínimos da ficha de cada bem"
titulo_seo: "Cadastro do imobilizado: campos da ficha do bem"
resumo: Uma ficha de bem incompleta trava o CIAP, distorce a depreciação e enfraquece o inventário. Veja quais campos mínimos o cadastro do imobilizado deve ter e como mantê-los conciliados.
data: 2026-12-26
categoria: Ativo Imobilizado
tags: [ativo imobilizado, CIAP, CPC 27, depreciação, vida útil, controle patrimonial, inventário, cadastro de produtos]
fontes:
  - CPC 27 (Ativo Imobilizado) | https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos/Pronunciamento?Id=58
  - Lei Complementar nº 87/1996, art. 20 (crédito do ativo permanente) | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm
  - SPED, EFD ICMS/IPI, manuais e documentos técnicos | https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/efd-icms-ipi/manuais-e-documentos-tecnicos
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar o texto do CPC 27 sobre custo, vida útil, valor residual e componentes
  - Confirmar no leiaute vigente da EFD ICMS/IPI (Bloco G) os campos exigidos para o CIAP
  - A lista de campos é uma recomendação de controle interno, não uma exigência legal única; ajustar ao porte e ao sistema da empresa
  - Os números do exemplo são ilustrativos e não representam nenhuma empresa real
faq:
  - Quais campos o cadastro do imobilizado precisa ter? | No mínimo: identificação (plaqueta e descrição), data e documento de aquisição, custo, vida útil, valor residual, localização, responsável e vínculo com a nota fiscal de origem.
  - O cadastro contábil e o do CIAP podem ser separados? | Podem coexistir, mas precisam ser conciliados. Divergência entre os dois é fonte frequente de erro no crédito de ICMS e na depreciação.
  - Com que frequência revisar o cadastro? | Ao menos uma vez por ano, junto do inventário, e a cada transferência, baixa ou mudança relevante no bem.
---

A fiscalização pede o detalhamento de um bem que gerou crédito de ICMS pelo CIAP. A empresa encontra a linha no razão, mas não consegue ligar à nota de compra, à plaqueta nem à localização atual. O bem existe, o crédito pode até ser devido, mas a prova está espalhada. O problema raramente é o bem: é a **ficha**.

## Por que a ficha importa

O cadastro do imobilizado alimenta quatro rotinas ao mesmo tempo: a depreciação contábil e fiscal, o CIAP, o inventário físico e a baixa. Se um campo falta ou diverge, o erro aparece em todas. Para o conceito geral, veja [o que é ativo imobilizado e o CPC 27](/ativo-imobilizado-o-que-e-cpc-27/).

## Campos mínimos recomendados

| Grupo | Campos | Para que servem |
|---|---|---|
| Identificação | Plaqueta, descrição, marca, modelo, número de série | Inventário e rastreio. Veja [plaquetas e TAGs](/plaquetas-tag-identificacao-patrimonial/) |
| Origem | Nota fiscal, fornecedor, data de entrada, chave da NF-e | Prova do custo e do crédito |
| Custo | Valor de aquisição, gastos para pôr em uso, componentes | Base da depreciação ([por componentes](/depreciacao-por-componentes-cpc-27/)) |
| Depreciação | Data de início de uso, vida útil, valor residual, método | Cálculo e revisão anual ([vida útil](/revisao-anual-vida-util-valor-residual-cpc-27/)) |
| Fiscal | Indicador de crédito de ICMS, data do crédito, parcelas do CIAP | Escrituração do [CIAP](/ciap-efd-icms-ipi-bloco-g/) |
| Localização | Estabelecimento, centro de custo, área, responsável | Inventário e transferências |
| Situação | Em uso, parado, em obra, em poder de terceiros, baixado | Controle e [baixa](/bens-nao-localizados-inventario-baixa-imobilizado/) |

## Exemplo numérico (ilustrativo)

Uma máquina hipotética custa R$ 240.000, tem valor residual estimado de R$ 24.000 e vida útil de 10 anos, pelo método linear.

| Item | Valor (R$) |
|---|---|
| Valor depreciável (custo menos residual) | 216.000 |
| Depreciação anual | 21.600 |
| Depreciação mensal | 1.800 |

As contas foram refeitas em Python. Se a ficha estiver sem valor residual, a base seria de R$ 240.000 e a depreciação anual de R$ 24.000: uma diferença de R$ 2.400 por ano, apenas por um campo em branco. Em um parque com centenas de bens, esse tipo de falha se multiplica.

## Erros comuns no cadastro

- **Descrição genérica:** "máquina" ou "equipamento", sem série ou modelo.
- **Sem vínculo com a nota fiscal:** custo sem origem comprovável.
- **Bem em obra sem data de início de uso:** a depreciação começa no momento errado. Veja [imobilizado em andamento](/imobilizado-em-andamento-obras/).
- **Localização desatualizada** após [transferência entre filiais](/ativo-imobilizado-transferencia-entre-filiais/).
- **Campos fiscais e contábeis em sistemas diferentes**, sem conciliação periódica. Veja [conciliação com razão, inventário e CIAP](/conciliar-imobilizado-razao-inventario-ciap/).

## Governança do cadastro

Defina quem pode criar e alterar fichas, exija o anexo da nota fiscal na inclusão e registre histórico de alterações. A segregação entre quem cadastra, quem confere e quem aprova reduz o risco de erro e de fraude. Veja [segregação de funções no inventário](/inventario-imobilizado-segregacao-funcoes-quem-faz-confere-aprova/).

## O que fazer agora

1. Extraia o cadastro e conte quantos bens estão sem nota fiscal, sem valor residual ou sem data de início de uso.
2. Priorize os bens de maior valor e os que geram crédito pelo CIAP.
3. Compare o cadastro contábil com o do CIAP, bem a bem.
4. Corrija as descrições e inclua número de série onde faltar.
5. Atualize localização e responsável junto do próximo inventário.
6. Documente o padrão de preenchimento para as próximas aquisições.
