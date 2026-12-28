---
titulo: "Revisão do Sistema Harmonizado: como preparar o cadastro de NCM antes da próxima atualização"
titulo_seo: "Revisão do Sistema Harmonizado: prepare a NCM"
resumo: O Sistema Harmonizado é revisado periodicamente e a NCM acompanha. Quem não prepara o cadastro de produtos descobre tarde o código antigo na nota fiscal. Veja um roteiro simples de mapeamento e teste.
data: 2026-11-30
categoria: Classificação Fiscal
tags: [NCM, classificação fiscal, cadastro de produtos, TIPI, Sistema Harmonizado]
fontes:
  - Resolução Gecex nº 272/2021 (adaptação da NCM e da TEC ao SH-2022), Ministério do Desenvolvimento, Indústria, Comércio e Serviços | https://www.gov.br/mdic/pt-br
  - Siscomex, portal único de comércio exterior (Classif, manual do usuário) | https://www.gov.br/siscomex/pt-br
checagem:
  - Os sites oficiais não puderam ser abertos durante a redação; confirmar a Resolução Gecex nº 272/2021 e que ela adaptou a NCM ao SH-2022
  - O texto afirma que o SH é revisado periodicamente e que a NCM é atualizada por resolução do Gecex; confirmar o ciclo e o calendário da próxima revisão antes de citar datas (o texto não cita data)
  - Confirmar se a TIPI e as tabelas de PIS/COFINS acompanham a mudança de NCM por ato próprio, para cada tributo
faq:
  - Quando a NCM muda, a tributação muda junto? | Nem sempre. Em muitos casos o produto só troca de código e a alíquota continua a mesma. Em outros, o desdobramento de um item separa produtos que tinham tributação diferente. É preciso conferir a TIPI e as tabelas de cada tributo.
  - Quem define o novo código do meu produto? | A empresa classifica com base na nomenclatura e nas regras de interpretação. Em dúvida real, cabe consulta à Receita Federal, que traz segurança sobre o código.
  - O que acontece se a nota sair com NCM desatualizada? | Dependendo do caso, a nota pode ser rejeitada na validação ou aceita com erro de classificação, que gera risco em fiscalização e em créditos de PIS, COFINS e IPI.
---

Em um dia qualquer, o ERP começa a rejeitar notas porque o código de NCM de um produto não existe mais na tabela. Ou, pior, a nota é aceita com um código antigo e o problema só aparece em uma fiscalização, anos depois. A NCM não é fixa: ela segue o Sistema Harmonizado (SH), que é revisado periodicamente pela Organização Mundial das Aduanas, e o Brasil incorpora as mudanças por resolução do Gecex. Foi assim na adaptação da NCM ao SH-2022, feita pela Resolução Gecex nº 272/2021.

## O que costuma acontecer em uma revisão

- **Troca de código sem mudança de produto.** O item é o mesmo, o código é outro.
- **Desdobramento.** Uma posição é dividida em duas ou mais, e o produto passa a ficar em uma delas conforme uma característica (composição, uso, tamanho).
- **Fusão.** Posições são agrupadas, e produtos antes distintos passam a ter o mesmo código.
- **Mudança de texto.** A descrição muda e a fronteira entre posições se move, sem alteração visível de código.

O ponto crítico é o desdobramento: dois produtos que antes tinham o mesmo código e a mesma tributação podem ter regras diferentes depois da divisão.

## Por que isso importa para o fiscal

A NCM alimenta várias decisões da empresa:

| Tributo ou obrigação | Onde a NCM aparece |
|---|---|
| IPI | Alíquota na TIPI |
| PIS e COFINS | Regimes especiais (monofásico, alíquota zero) por NCM |
| ICMS | Substituição tributária e benefícios por NCM, conforme o estado |
| Notas fiscais | Validação do campo na NF-e |
| Reforma Tributária | Base para a classificação de produtos nos novos tributos |

Um código errado contamina todos esses pontos. O efeito sobre crédito é direto: crédito de PIS e COFINS tomado sobre produto classificado errado pode ser glosado. Veja os cuidados no post sobre [erros de classificação de NCM](/erro-classificacao-ncm-riscos/).

## Roteiro de preparação

1. **Extraia o cadastro.** Liste todos os produtos ativos com NCM, descrição, unidade e a data do último uso.
2. **Limpe antes de mapear.** Inativar o que não é mais vendido reduz o trabalho e o risco. O método está em [Saneamento do cadastro de produtos no ERP](/saneamento-cadastro-produtos-erp-ncm/).
3. **Marque os itens de risco.** Produtos de posições grandes e genéricas (peças, componentes, materiais diversos) são os mais sujeitos a desdobramento.
4. **Mapeie código antigo para novo** quando a tabela de correlação for publicada, com validação técnica de cada item duvidoso.
5. **Teste no ambiente de homologação** a emissão de notas e a escrituração com os novos códigos antes da virada.
6. **Reveja as regras de tributação no ERP** (IPI, PIS, COFINS, ST) que dependem da NCM.
7. **Guarde a memória de classificação.** A razão de cada classificação deve ficar registrada, com a fundamentação.

## Quando consultar

Se o produto cai na fronteira entre duas posições e a diferença muda tributo, a consulta de classificação fiscal à Receita traz segurança. O caminho está em [Consulta de classificação fiscal](/consulta-classificacao-fiscal-receita-federal/).

## O que fazer agora

1. Extraia o cadastro e conte quantos produtos ativos você tem por NCM.
2. Separe as 20 NCM de maior faturamento e revise a fundamentação de cada uma.
3. Acompanhe o portal do Ministério e do Siscomex para saber quando a nova tabela for publicada.
4. Defina quem no fiscal e na TI será responsável pelo mapeamento e pelos testes.
5. Documente as classificações duvidosas para a consulta.

A classificação correta depende das características do produto. Este texto mostra o método, não define o código da sua mercadoria.
