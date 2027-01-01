---
titulo: "Laudo de energia em usina de açúcar e etanol: o crédito de ICMS na safra, na entressafra e na lavoura"
titulo_seo: "Laudo de energia em usina de açúcar e etanol"
resumo: Na usina, a energia comprada se concentra na entressafra, quando a fábrica não mói. Veja por que o índice medido na safra não serve para o ano todo e como o laudo separa indústria, manutenção e lavoura.
data: 2027-01-01
categoria: Laudos Técnicos
servico: energia-eletrica
tags: [laudo técnico, energia elétrica, crédito de ICMS, índice de aproveitamento, Minas Gerais, exportação, fiscalização]
fontes:
  - Lei Complementar nº 87/1996 (Lei Kandir), arts. 21, 23 e 33, II | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm
  - RICMS/MG 2023 (Decreto nº 48.589/2023), Parte Geral, art. 31, IV e §§ 10 e 11, e art. 32, § 2º | https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/ricms_2023_seco/regulamento2023_1.html
  - Lei Complementar nº 214/2025 (IBS e CBS), arts. 47 e 57 | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm
checagem:
  - O site do Planalto não abriu na rede desta execução. A LC 87/1996 e a LC 214/2025 foram lidas na cópia de 31/12/2026 guardada em fontes-oficiais/. O art. 31, § 11, do RICMS/MG foi conferido no site da SEF-MG em 01/01/2027
  - O tratamento da energia consumida na manutenção da entressafra não tem regra expressa na LC 87/1996 nem no RICMS/MG. O texto apresenta as duas leituras e não afirma qual prevalece. Conferir se há consulta de contribuinte da SEF-MG ou decisão do CC/MG sobre usinas antes de aplicar a leitura favorável
  - Conferir se há decisão do CC/MG ou consulta da SEF-MG sobre a combinação das alíneas b e c do art. 33, II, da LC 87/1996 (industrialização e proporção das exportações) para a energia não industrial de indústria exportadora
  - Conferir com o responsável técnico o critério para aplicar o índice à energia comprada quando ela se mistura com a energia gerada pela cogeração no mesmo barramento (o texto trata como escolha de metodologia a documentar)
  - Na compra de energia no mercado livre, a forma de cobrança do ICMS varia por estado; o texto não detalha esse ponto
  - Os registros C500 e C590 da EFD ICMS/IPI são citados como os registros das contas de energia; conferir no Guia Prático da EFD vigente a forma de escriturar o crédito parcial no estado
  - Consumos em MWh, ICMS por MWh, percentuais e meses de safra do exemplo são ilustrativos, não representam empresa real, e as contas foram refeitas em Python
faq:
  - A energia gerada com bagaço na própria usina dá crédito de ICMS? | Não há crédito sobre a energia que a própria usina gera, porque ela não entra com ICMS cobrado por outro contribuinte. O crédito se refere à energia comprada. A geração própria importa para o laudo porque muda quanto se compra em cada época do ano.
  - A venda do excedente de energia muda o crédito da energia comprada? | Não por si só. A hipótese de crédito da energia que é objeto de saída de energia elétrica trata de quem compra energia para revender. A energia que a usina vende costuma ser a gerada com bagaço, e a energia comprada para consumo segue as regras da industrialização e da exportação.
  - O laudo da usina precisa ser refeito todo ano? | Precisa ser revisado quando muda a configuração de compra e geração, por exemplo com nova caldeira, novo turbogerador, ampliação da destilaria ou mudança no calendário de safra. Sem essas mudanças, a revisão pode se limitar a confirmar os dados de medição de cada período.
  - Posso recuperar o crédito de energia dos últimos anos? | Em regra, sim, dentro de cinco anos contados da emissão do documento (art. 23 da LC 87/1996). Em Minas Gerais, o crédito não aproveitado na época própria é escriturado na EFD, conforme o art. 32, § 2º, do RICMS/MG. O índice de cada ano passado precisa de dados daquele ano.
---

A usina de açúcar e etanol tem direito ao crédito de ICMS da energia elétrica comprada e consumida na industrialização da cana: moagem, fabricação de açúcar, destilaria. O problema é de calendário. Durante a safra, a cogeração com bagaço costuma suprir quase toda a carga, e a usina compra pouca energia. A maior parte da energia comprada entra na entressafra, quando a fábrica está parada para manutenção. Um laudo que mede o consumo na safra e aplica o mesmo índice ao ano inteiro credita a maior justamente nas faturas mais pesadas. O laudo da usina precisa de um índice por período e de uma separação clara entre fábrica, manutenção, apoio e lavoura.

## O que a lei permite para a energia da usina

A Lei Complementar nº 87/1996 restringe o crédito de energia elétrica no art. 33, II. A entrada de energia dá direito a crédito quando:

- for objeto de operação de saída de energia elétrica (alínea a);
- for consumida no processo de industrialização (alínea b);
- seu consumo resultar em saída para o exterior, na proporção destas sobre as saídas totais (alínea c);
- nas demais hipóteses, só a partir de 1º de janeiro de 2033 (alínea d).

Minas Gerais repete essas hipóteses no art. 31, § 11, do RICMS/MG 2023 e acrescenta uma quarta (inciso IV): energia consumida como insumo energético em atividade de mineração, em beneficiamento não industrial ou acondicionamento não industrial complementar à produção primária. O § 10 do mesmo artigo limita essa hipótese a 31 de dezembro de 2032. Outros estados têm redação própria, e a usina de outro estado precisa ler o seu regulamento.

Para a usina, a alínea b é a principal. A cana entra e sai açúcar e etanol: isso é industrialização. A alínea a, por sua vez, não ajuda: ela trata da energia comprada que sai como energia (comercialização), e a energia que a usina vende é, em regra, a gerada com bagaço, que não veio com ICMS de ninguém.

## Por que o calendário da usina distorce o índice

O laudo de energia calcula um **índice de aproveitamento**: a parcela do consumo ligada ao processo produtivo. Numa indústria comum, a energia comprada acompanha a produção. Na usina, acontece o inverso:

| Período | Fábrica | Cogeração | Energia comprada |
|---|---|---|---|
| Safra | Moagem, fábrica de açúcar e destilaria em operação | Supre a maior parte da carga | Pouca: partidas, paradas de caldeira ou turbina, picos |
| Entressafra | Parada para manutenção | Desligada, sem bagaço | Quase toda a carga da unidade |

O consumo da safra é, na maior parte, produtivo, e o índice medido nessa época sai alto. Na entressafra, a mesma unidade consome energia em oficinas, usinagem de peças, solda, testes de equipamentos, escritório, refeitório, alojamento, iluminação externa, captação e tratamento de água, tancagem e expedição de etanol e açúcar do estoque. Esses usos têm outra natureza, e é nessa época que a fatura da distribuidora pesa.

O post sobre [produção sazonal e índice anual ou mensal](/indice-energia-sazonal-media-anual-ou-mensal-laudo-icms/) explica o conceito geral. Na usina, a diferença não é de grau: o período de maior compra é o de menor uso produtivo.

## Exemplo ilustrativo: índice da safra aplicado ao ano

Uma usina hipotética em Minas Gerais mói de abril a novembro (8 meses). Os números abaixo são inventados para mostrar o raciocínio e foram refeitos em Python.

| Dado de partida | Valor |
|---|---|
| Energia comprada na safra | 180 MWh por mês, 1.440 MWh em 8 meses |
| Energia comprada na entressafra | 1.100 MWh por mês, 4.400 MWh em 4 meses |
| ICMS cobrado por MWh (ilustrativo) | R$ 150 |
| ICMS da safra | R$ 216.000 |
| ICMS da entressafra | R$ 660.000 |
| ICMS do ano | R$ 876.000 |
| Índice do laudo medido na safra | 88% |

A entressafra responde por 75% do ICMS do ano em apenas 4 meses. O laudo por período levantou o uso da energia comprada na entressafra assim:

| Uso na entressafra | Participação | MWh |
|---|---|---|
| Manutenção industrial (oficinas, usinagem, solda, testes de moendas e bombas) | 55% | 2.420 |
| Administração, refeitório, alojamento, iluminação externa | 30% | 1.320 |
| Água, tancagem e expedição de produto acabado | 15% | 660 |

Agora, o crédito em três critérios:

| Critério | Conta | Crédito no ano |
|---|---|---|
| 1. Índice da safra aplicado ao ano todo | 88% × R$ 876.000 | R$ 770.880 |
| 2. Por período, manutenção industrial com crédito | 88% × R$ 216.000 + 55% × R$ 660.000 | R$ 553.080 |
| 3. Por período, só a operação da safra com crédito | 88% × R$ 216.000 | R$ 190.080 |

O critério 1 credita R$ 217.800 a mais do que o critério 2 e R$ 580.800 a mais do que o 3. Em índice efetivo, o 2 equivale a 63,1% do ICMS do ano, e o 3 a 21,7%. O número que a usina consegue defender depende da resposta a uma pergunta: a energia da manutenção na entressafra é consumida no processo de industrialização?

## O ponto em disputa: a manutenção da entressafra

Nem a LC 87/1996 nem o RICMS/MG tratam da entressafra. Há duas leituras.

**Leitura restritiva.** Só há crédito quando a energia é consumida no processo de industrialização. Na entressafra não há moagem nem fabricação, logo a energia das oficinas e dos testes não está no processo. É a leitura mais provável numa fiscalização e leva ao critério 3.

**Leitura favorável à usina.** A manutenção da entressafra é condição técnica da safra seguinte: sem reformar moendas, caldeiras e colunas de destilação, não há industrialização. A energia que recupera os equipamentos da fábrica estaria ligada ao processo, mesmo fora dos meses de moagem. Leva ao critério 2.

O ponto em disputa é se "consumida no processo de industrialização" exige processo em curso ou alcança o que o prepara. O laudo não resolve essa questão, mas define se ela pode ser discutida. Se a manutenção industrial estiver separada por medidor ou levantamento de cargas, com ordens de serviço que ligam cada oficina aos equipamentos da fábrica, a empresa escolhe a leitura sabendo o que está em jogo. Se tudo estiver misturado num índice único, nenhuma das leituras se sustenta. O tema conversa com o post sobre [parada de manutenção programada](/parada-manutencao-programada-indice-laudo-energia-icms/); na usina, porém, a parada dura meses e concentra a maior parte da energia comprada.

Administração, refeitório, alojamento e iluminação externa ficam fora nas duas leituras, salvo pela proporção das exportações, tratada abaixo.

## Lavoura, irrigação e vinhaça: outra regra

A usina costuma ter unidades consumidoras espalhadas pelo campo: pivôs de irrigação, captação de água, bombas de fertirrigação com vinhaça, oficina agrícola, balança. Três cuidados:

1. **Estabelecimento.** O crédito é do estabelecimento que recebe a energia. Fatura de unidade consumidora ligada à área agrícola ou a outra inscrição estadual não entra no crédito da fábrica. O post sobre [índice por estabelecimento](/laudo-energia-varias-filiais-indice-por-estabelecimento/) detalha esse ponto.
2. **Natureza.** Irrigar e adubar o canavial é produção rural, não industrialização. Em Minas Gerais, o inciso IV do § 11 fala de mineração e de beneficiamento ou acondicionamento não industrial complementar à produção primária. Irrigação e fertirrigação não aparecem ali. Sem hipótese expressa, a regra é a da alínea d: crédito só a partir de 2033.
3. **Fronteira.** O bombeamento da vinhaça dentro da destilaria e o da aplicação no campo podem estar no mesmo circuito. O laudo deve mostrar onde cada bomba está, o que ela faz e em qual medição aparece.

## Exportação de açúcar: a alínea c

Muitas usinas exportam parte do açúcar. A alínea c do art. 33, II, dá crédito da energia na proporção das saídas para o exterior sobre as saídas totais. Para a energia da fábrica, isso não acrescenta nada, porque ela já tem crédito pela industrialização. A questão está na parte não industrial (administração, apoio e, na leitura restritiva, a manutenção da entressafra).

Uma leitura aplica a alínea b à parcela industrial e a alínea c à parcela restante. Outra sustenta que as hipóteses não se somam dessa forma. A combinação não é pacífica, e o cálculo precisa de duas coisas documentadas: o critério adotado e a proporção de exportações do período, tirada das notas de saída e da comprovação das exportações. O post sobre [crédito de ICMS na exportação](/credito-icms-exportacao-manutencao/) trata do saldo credor que isso costuma gerar.

Se parte das saídas internas da usina for isenta ou não tributada, o art. 21, II, da LC 87/1996 manda estornar o crédito ligado a essas saídas. Saídas com base de cálculo reduzida podem exigir estorno proporcional, conforme a legislação do estado.

## O que prova o crédito numa usina

- **Datas de safra e entressafra** de cada ano: relatórios diários de moagem com início e fim da moagem.
- **Medição no ponto de conexão**: energia consumida da rede e energia injetada, mês a mês, com a memória de massa do medidor.
- **Dados da cogeração**: geração bruta, consumo interno e horas de parada de caldeiras e turbogeradores na safra.
- **Critério de rateio entre energia comprada e gerada** na safra, quando as duas alimentam o mesmo barramento. É escolha de metodologia e precisa estar escrita no laudo.
- **Levantamento de cargas ou medição setorial da entressafra**, com as ordens de serviço da manutenção e o cronograma da reforma.
- **Lista de unidades consumidoras**, com endereço, estabelecimento e inscrição estadual.
- **Escrituração**: as contas de energia na EFD ICMS/IPI (registros C500 e C590) e o crédito lançado batendo com a memória de cálculo do laudo, período a período.

## Onde a usina costuma errar

1. **Índice da safra no ano todo.** O laudo é feito com a fábrica moendo e aplicado às faturas da entressafra. O excesso fica concentrado nos meses de maior ICMS e é fácil de achar cruzando as faturas com o período de moagem. A consequência é a glosa do crédito a maior, com multa e juros.
2. **Faturas do campo no crédito da fábrica.** Pivôs e captação somados às faturas industriais. A glosa, nesse caso, é da fatura inteira, porque falta a hipótese de crédito e, muitas vezes, o estabelecimento é outro.
3. **Laudo que ignora a cogeração.** O documento descreve cargas e horas de operação, mas não diz de onde veio a energia em cada época. O auditor compara o índice com o perfil de compra e o índice perde credibilidade, inclusive na parte correta.

## O que muda com a Reforma Tributária

O crédito de ICMS da energia segue as regras atuais enquanto o ICMS existir, até 2032, e a recuperação do passado continua sujeita ao prazo de cinco anos. Para IBS e CBS, a LC nº 214/2025 adota o crédito amplo: o art. 47 admite o crédito das aquisições, exceto as de uso ou consumo pessoal definidas no art. 57, desde que a operação esteja em documento fiscal eletrônico idôneo e o débito tenha sido extinto. A distinção entre energia da fábrica, da manutenção e da administração deixa de definir o crédito desses tributos. Até 2032, continua definindo o do ICMS.

## O que fazer agora

1. Monte uma planilha com os últimos 12 meses de faturas de energia da unidade industrial: MWh comprados e ICMS por mês, marcando safra e entressafra pelas datas de moagem.
2. Calcule quanto do ICMS do ano caiu na entressafra. Se passar da metade, o índice único é o primeiro ponto a revisar.
3. Confira no laudo vigente em que período as cargas foram levantadas e se ele traz índice próprio para a entressafra.
4. Separe as faturas das unidades consumidoras do campo e confira em qual estabelecimento e com qual critério o ICMS delas foi creditado na EFD ICMS/IPI.
5. Reúna as ordens de serviço e o cronograma da última entressafra para documentar a manutenção industrial.
6. Se a usina exporta, levante a proporção das exportações de cada mês e defina, com base na legislação do estado, o critério para a energia não industrial.
