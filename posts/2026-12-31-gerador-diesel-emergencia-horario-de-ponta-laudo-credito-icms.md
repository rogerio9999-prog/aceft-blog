---
titulo: "Gerador a diesel na fábrica: o combustível dá crédito de ICMS? O que o laudo precisa mostrar"
titulo_seo: "Diesel de gerador e crédito de ICMS: laudo"
resumo: O diesel do gerador de emergência e do gerador usado no horário de ponta não recebem o mesmo tratamento. Veja o que o laudo deve registrar (horas, consumo e finalidade) para sustentar o crédito de ICMS.
data: 2026-12-31
categoria: Laudos Técnicos
tags: [laudo técnico, crédito de ICMS, combustíveis, fiscalização, Minas Gerais, índice de aproveitamento]
fontes:
  - Lei Complementar nº 87/1996 (Lei Kandir), art. 20 (direito ao crédito) e art. 33 (uso e consumo) | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm
  - Secretaria de Estado de Fazenda de Minas Gerais, legislação tributária (RICMS/MG) | https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/
checagem:
  - As fontes oficiais não puderam ser abertas na rede desta execução; confirmar o texto do art. 20 da LC 87/1996 e as regras vigentes do estado sobre crédito de combustível consumido no processo produtivo
  - Confirmar no RICMS do estado do contribuinte (o texto cita Minas Gerais apenas como referência de onde consultar) se o diesel de gerador de emergência gera crédito e em quais condições
  - Confirmar se há entendimento da Secretaria de Fazenda do estado, por consulta de contribuinte, sobre o diesel consumido em gerador no horário de ponta
  - Confirmar o prazo de cinco anos para crédito extemporâneo e o procedimento do estado, citados na FAQ
  - Os números do exemplo (litros por hora e horas de uso) são ilustrativos e não representam nenhuma empresa real
faq:
  - O diesel do gerador de emergência sempre gera crédito de ICMS? | Não. Depende da legislação do estado e da finalidade do gerador. Gerador que só entra em falha de energia e não participa do processo produtivo costuma ser tratado com mais cautela do que o que alimenta a produção.
  - O que o laudo precisa conter sobre o gerador? | Finalidade, equipamentos atendidos, horas de funcionamento, consumo em litros por hora, forma de medição e registro dos abastecimentos, com evidência fotográfica e documentos.
  - Posso aproveitar o crédito do diesel dos anos anteriores? | Em regra, o prazo para o crédito extemporâneo é de cinco anos, mas o procedimento e as condições variam por estado e exigem conferência da escrituração e dos documentos.
---

A fábrica tem um gerador a diesel. Parte do ano ele fica parado, pronto para uma queda de energia. Em outros períodos, é ligado para evitar a tarifa mais cara do horário de ponta. O contador lança o diesel como uso e consumo e não aproveita nenhum crédito de ICMS. Ou o contrário: aproveita tudo, sem separar uma situação da outra. Nos dois casos, falta o documento que explica o que o gerador faz.

## Dois geradores, dois tratamentos

O ICMS é estadual. Cada estado trata o crédito de combustível pela sua legislação, dentro das regras gerais da Lei Complementar 87/1996. Por isso, antes de qualquer conclusão, identifique o estado do estabelecimento e a regra vigente (em Minas Gerais, por exemplo, a consulta parte do RICMS/MG e das orientações da Secretaria de Fazenda).

O que muda o raciocínio é a **finalidade** do gerador:

| Uso do gerador | Raciocínio usual | Cuidado |
|---|---|---|
| Emergência (falha de energia) | O combustível não integra o processo produtivo de forma contínua | Muitos fiscos tendem a tratar como uso e consumo; confirme a regra do estado |
| Horário de ponta ou geração própria para a produção | O diesel substitui energia que alimenta a linha produtiva | Exige prova de que a energia gerada vai ao processo |
| Gerador de área administrativa | Não participa da produção | Em regra fica fora do crédito |

Esse quadro é um guia de raciocínio, não uma resposta pronta. A decisão depende do estado, da atividade do estabelecimento e do conjunto de provas.

## O que o laudo precisa registrar

Um laudo técnico que sustente o crédito do diesel de gerador deve mostrar, com dados medidos e não estimados:

- **Finalidade do gerador:** emergência, ponta, contingência de processo contínuo, ou mais de uma.
- **Cargas atendidas:** quais equipamentos e setores ficam ligados ao gerador (use o diagrama unifilar, veja [como ler o diagrama unifilar](/diagrama-unifilar-laudo-energia-icms-como-ler/)).
- **Horas de funcionamento:** horímetro do gerador, com leitura periódica registrada.
- **Consumo:** litros por hora em cada regime de carga, de preferência por medição, não só pela ficha do fabricante.
- **Abastecimentos:** notas fiscais, volumes e controle do tanque (veja [tanque de combustível próprio e controle de abastecimento](/tanque-combustivel-proprio-controle-abastecimento-laudo-icms/)).
- **Separação por finalidade:** o volume que foi para a produção e o que foi para emergência ou área administrativa.

## Exemplo numérico (ilustrativo)

Uma empresa hipotética tem um gerador que consome 80 litros por hora com a carga típica. No ano, o horímetro mostra 1.200 horas em horário de ponta, alimentando a linha produtiva, e 300 horas de emergência e testes.

| Finalidade | Horas | Litros (80 L/h) | Participação |
|---|---|---|---|
| Horário de ponta (produção) | 1.200 | 96.000 | 80% |
| Emergência e testes | 300 | 24.000 | 20% |
| Total | 1.500 | 120.000 | 100% |

Refizemos as contas em Python: 1.200 x 80 = 96.000; 300 x 80 = 24.000; 96.000 / 120.000 = 80%. O índice só vale se a medição sustentar as 1.200 horas e se a legislação do estado admitir o crédito dessa finalidade. Os números não representam nenhuma empresa real.

Veja também o roteiro de [consumo de combustível por equipamento e horímetro](/consumo-combustivel-por-equipamento-horimetro-laudo-icms/), que serve de base para o mesmo tipo de controle.

## Erros que costumam aparecer na fiscalização

1. Lançar todo o diesel como crédito, sem separar emergência.
2. Não lançar nada, e perder um crédito que existia para o horário de ponta.
3. Horímetro sem leitura periódica, sem foto e sem responsável.
4. Laudo que usa o consumo de placa do gerador, sem medição em operação.
5. Abastecimento por nota de posto sem ligação com o tanque do gerador.

## O que fazer agora

- Liste todos os geradores do estabelecimento e a finalidade de cada um.
- Instale ou confirme o horímetro e passe a registrar a leitura todo mês, com foto.
- Separe as notas de diesel e o controle do tanque de cada gerador.
- Pesquise a regra do seu estado sobre o crédito do combustível consumido na produção e, se houver dúvida, avalie uma consulta formal à Secretaria de Fazenda.
- Guarde o diagrama unifilar atualizado, mostrando o que o gerador alimenta.
- Só então calcule o índice e revise a escrituração dos últimos cinco anos, conforme o procedimento do estado.
