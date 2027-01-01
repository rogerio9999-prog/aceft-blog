# Blog AC&FT (blog.aceft.com.br)

Blog da AC&FT Assessoria e Consultoria Fiscal e Tributária (Uberaba/MG, atendimento em todo o Brasil).
Site institucional: https://aceft.com.br (hospedado na Locaweb, fora deste repositório).

**Público:** donos, diretores financeiros, controllers, contadores e equipes fiscais de **indústrias, comércio, mineração e prestadores de serviço**, em geral no Lucro Real ou Presumido (e também empresas do Simples, no tema do crédito monofásico). É um público técnico: pode usar os termos do dia a dia fiscal (CIAP, SPED, EFD ICMS/IPI, EFD-Contribuições, PER/DCOMP), sempre explicando a sigla na primeira vez.

**Serviços da AC&FT que o blog apoia:** laudos técnicos de crédito de ICMS (energia elétrica, combustíveis, gás combustível, telecomunicações), laudos de perda (desossa, evaporação na panificação), recuperação de PIS e COFINS (insumos, últimos 5 anos), crédito monofásico no Simples Nacional, revisão fiscal dos últimos 5 anos, ativo imobilizado (inventário físico com TAGs, avaliação, vida útil, depreciação, CIAP), classificação fiscal (NCM) e adequação à Reforma Tributária (classificação para IBS e CBS).

## Estrutura

- `posts/*.md`: um arquivo por artigo. **É aqui que o conteúdo novo entra.**
- `build.py`: gera o site em `_site/` (página inicial, temas, **tags** `/tag/slug/`, artigos, página **/sobre/**, página de **busca** `/buscar/` com `search-index.json`, RSS, sitemap, robots.txt). Inclui dados estruturados (Organization/AccountingService, WebSite, BlogPosting, BreadcrumbList e FAQPage) e a verificação do Bing Webmaster Tools (`msvalidate.01`). O Google é verificado pela propriedade de domínio `aceft.com.br` (não precisa de tag).
- `style.css`, `assets/`: visual e imagens (mesma identidade do aceft.com.br).
- `CNAME`: domínio do GitHub Pages (blog.aceft.com.br).
- `.github/workflows/deploy.yml`: publica no GitHub Pages a cada push na `main` e todo dia às 06:00.
- `.github/workflows/validar-posts.yml`: confere o build em todo Pull Request e, nos da rotina, se o post novo não repete um que o blog já tem.
- `parecidos.py`: lista os posts mais próximos de um tema ou de um texto e barra o que repete um post do blog (veja "Antes de escrever").
- `.github/workflows/auto-publicar.yml`: publica sozinho os PRs `posts/...` às 11:45 de Brasília (detalhes em "Publicação automática").

Comandos: `python build.py` (gera), `python build.py --serve` (gera e serve em localhost:8000), `python build.py --rascunhos` (inclui rascunhos e datas futuras).
O build **falha** se um post tiver campo obrigatório faltando, categoria inválida, slug repetido ou travessão. Rode-o sempre antes de abrir o PR.

## Formato de um post

Nome do arquivo: `posts/AAAA-MM-DD-slug-curto.md` (o slug vira a URL `https://blog.aceft.com.br/slug-curto/`).

```markdown
---
titulo: "Título claro, com o benefício ou a dúvida do leitor"
titulo_seo: "Frase curta e completa, até 52 caracteres"
resumo: Uma ou duas frases (até ~200 caracteres). Vira a meta description e o texto do card.
data: 2026-11-21
categoria: Créditos de ICMS
tags: [tag 1, tag 2, tag 3]
fontes:
  - Nome da norma, decisão ou página oficial | https://url-oficial
checagem:
  - Ponto que o revisor humano precisa conferir
---

Texto em Markdown, começando direto pelo problema do leitor (sem repetir o título).
```

- `titulo_seo` é **obrigatório em todo post novo**: vira a tag title que aparece no Google, com " | AC&FT" acrescentado pelo build. No máximo 52 caracteres (60 com o final), frase completa, com o termo que o cliente busca e sem repetir o de outro post. O build falha se passar de 60 ou se repetir. O `titulo` continua sendo o H1 da página.
- Campo opcional `servico`: endereço da página de serviço ligada ao artigo (ex.: `energia-eletrica`). Sem ele, o build escolhe pela categoria e pelo assunto. O link na primeira metade do texto e o botão "Conhecer o serviço" entram sozinhos: não escreva esses links no texto.
- Use aspas no título quando ele tiver dois-pontos ou caracteres especiais.
- Categorias válidas (exatamente assim): `Laudos Técnicos`, `Créditos de ICMS`, `PIS e COFINS`, `Recuperação de Créditos`, `Ativo Imobilizado`, `Classificação Fiscal`, `CBS / IBS`.
- Campos opcionais: `atualizado: AAAA-MM-DD`, `autor`, `slug`, `faq`.
- `checagem` **não aparece no site**: serve só para a revisão.
- Post com `data` futura só aparece no site a partir daquele dia.
- **`faq` (opcional, recomendado):** lista de 2 a 4 pares `Pergunta? | Resposta.` (um por linha, com `  - `). Vira uma seção "Perguntas frequentes" no fim do post e gera o dado estruturado `FAQPage` (pode render resultado rico no Google). A resposta é texto puro, curta e sem travessão. Exemplo:
  ```yaml
  faq:
    - O crédito de ICMS da energia vale para o comércio? | Em regra não: a regra geral adiou esse crédito. Há exceções para atividades de transformação, que dependem da legislação do estado.
    - Posso recuperar energia dos anos anteriores? | Sim, em regra os últimos cinco anos, conforme o art. 23 da LC 87/1996 e o procedimento do estado.
  ```
- **Tags:** reaproveite tags já usadas (veja outros posts) em vez de criar sinônimos. Uma tag só vira página própria (`/tag/slug/`) quando aparece em 2 ou mais posts, então tags consistentes constroem páginas de cauda longa.

## Rotina: 3 posts por semana

Às segundas, quartas e sextas, produzir **1 post**, em **um Pull Request** (branch `posts/AAAA-MM-DD`). Nos outros dias não há post novo. As linhas editoriais abaixo se revezam, uma por post, na ordem 1, 2, 3, 1...: veja a do post mais recente em `posts/` e use a seguinte. Com três por semana, o que conta é a profundidade: responda à dúvida logo no começo, traga exemplo com números e fonte oficial. **Nunca fazer push direto na `main`.**

1. **ICMS e laudos técnicos.** Crédito de ICMS sobre energia elétrica, combustíveis, gás, telecomunicações, insumos, material intermediário, uso e consumo, CIAP; como um laudo técnico sustenta o crédito (medição, rateio, registro fotográfico); laudos de perda (desossa, evaporação); decisões do STJ e do STF; regras estaduais (diga sempre de qual estado é a regra; use Minas Gerais como exemplo quando fizer sentido).
2. **PIS, COFINS e recuperação de créditos.** Conceito de insumo, exclusões da base, crédito monofásico no Simples Nacional, revisão fiscal dos últimos 5 anos, prescrição, PER/DCOMP, retificação de SPED e de declarações, cuidados com a compensação, jurisprudência.
3. **Ativo imobilizado, classificação fiscal e Reforma Tributária** (alternar entre os três). Inventário e conciliação do imobilizado, vida útil, depreciação fiscal e contábil, teste de recuperabilidade, CIAP, baixa de bens; NCM e seus reflexos em IPI, ICMS e PIS/COFINS; Reforma: crédito de IBS e CBS sobre bens de capital e insumos, classificação de produtos (cClassTrib), transição dos créditos de ICMS e PIS/COFINS.

### Antes de escrever: veja se já existe post parecido

1. Leia os títulos de todos os arquivos em `posts/` e levante pelo menos 4 candidatos da linha da vez.
2. Para o melhor deles, rode `python parecidos.py "título provável" "a pergunta que o post responde"`, que lista os 5 posts mais próximos do blog, e leia os 5 por inteiro.
3. Se algum já responde à mesma pergunta, mesmo com outro título, outro exemplo ou outro recorte, **descarte o tema e procure outro, novo**. Não vale variação, continuação nem versão atualizada. Repita até achar um assunto que o blog não tem.
4. Se um post antigo estiver desatualizado, não escreva outro por cima: registre no PR qual é e o que mudou.
5. Com o post pronto, rode `python parecidos.py posts/AAAA-MM-DD-slug.md`. Se aparecer REPETIDO, troque o tema. A validação do PR faz a mesma conta e não deixa publicar.

**Temas que o blog ainda não tem e devem vir primeiro**, quando chegar a vez da linha (faça a checagem assim mesmo): crédito de ICMS de energia para empresas exportadoras; inventário de ativo imobilizado, com etapas, prazo e o que a empresa prepara.

### Fontes oficiais guardadas no repositório

A pasta `fontes-oficiais/` tem o texto das principais leis e do RICMS/MG, copiado dos sites oficiais (veja o índice em `fontes-oficiais/LEIA-ME.md`). **Se a rede não abrir os sites oficiais, use essa pasta: ela vale como fonte primária lida.** Assim:

- Escolha um tema cuja base legal esteja na pasta e cite o artigo depois de ler o trecho com Grep. Confira a redação ali, e não de memória.
- Em `fontes`, ponha o endereço original, que está na primeira linha do arquivo.
- As cópias são de 31/12/2026. Em `checagem`, registre que a norma foi lida na cópia dessa data.
- Decisões de tribunais, soluções de consulta, alíquotas de tabela e normas que não estão na pasta continuam valendo a regra geral: sem confirmação, não cite número.

### Padrão de qualidade

O post precisa ser mais útil do que o que já aparece na primeira página do Google sobre o assunto. Para isso, todo texto tem:

1. **Resposta direta no começo.** As primeiras 2 a 4 frases respondem à pergunta do título, com a condição principal ("sim, quando..."). Os detalhes vêm depois.
2. **Um recorte específico.** Um problema de um tipo de empresa ou de operação. Nada de panorama genérico.
3. **A regra com a fonte.** Pelo menos duas fontes primárias lidas para este post, com o artigo citado no ponto do texto em que ele importa. Se há entendimentos diferentes (fisco, CARF, tribunais), mostre os dois lados e diga qual é o ponto em disputa.
4. **Um exemplo completo.** Dados de partida, conta passo a passo em tabela e o que o resultado significa. Sempre identificado como ilustrativo.
5. **O que prova o direito.** Quais documentos, registros do SPED ou medições sustentam a posição.
6. **Onde a empresa erra.** Dois ou três erros concretos, com a consequência de cada um.
7. **O que muda com a Reforma Tributária**, em um parágrafo, quando o assunto for afetado.
8. **"O que fazer agora"** com passos que alguém consegue executar nesta semana.

**Lista de conferência antes do PR** (todos os itens precisam passar):

- [ ] Quem ler só o primeiro parágrafo já sai com a resposta?
- [ ] Há algo aqui que os outros posts do blog não dizem?
- [ ] Cada parágrafo traz informação? Se puder sair sem falta, saiu?
- [ ] Um fiscal experiente contestaria alguma afirmação? Ela foi confirmada ou reescrita?
- [ ] As contas foram refeitas em Python e batem com o texto?
- [ ] O exemplo usa valores plausíveis para o porte da empresa citada?
- [ ] Os termos técnicos foram explicados na primeira vez?
- [ ] Os subtítulos, lidos sozinhos, contam a história do texto?
- [ ] Não há experiência, caso, número ou opinião atribuída à AC&FT que não esteja no site?

### Regras de conteúdo (obrigatórias)

- **Um artigo por dúvida.** Antes de escrever, procure em `posts/` se já existe artigo que responde à mesma pergunta, mesmo com outro título. Se existir, procure outro tema, novo, e registre no PR se o antigo precisa de atualização.
- **Artigos mesclados.** O campo opcional `redireciona_de: [slug-antigo]` faz o endereço antigo levar ao artigo atual. Nunca remova esse campo nem reutilize o endereço antigo.
- **Nada de bastidor no texto.** O leitor não pode ver como o post foi conferido. Nunca escreva no corpo frases como "as contas foram refeitas em Python" ou "o ponto está em `checagem`". O `build.py` recusa posts com esses termos.
- **Precisão acima de tudo.** Não inventar números, alíquotas, prazos, números de lei, de decreto, de convênio, de tema repetitivo ou de processo. Se não tiver certeza, pesquise na fonte oficial; se ainda assim não tiver, escreva de forma que não dependa do número e registre o ponto em `checagem`.
- **Fontes oficiais** em `fontes`, com link: Planalto, Receita Federal, CONFAZ, Secretarias de Fazenda estaduais (SEF-MG etc.), STJ, STF, CARF, CPC, CFC, DOU. Nada de blogs de terceiros como fonte.
- **ICMS é estadual.** Toda regra de ICMS deve dizer de qual estado é, ou explicar que varia por estado.
- **Sem promessas** de valores ou percentuais de recuperação ("recupere milhões", "crédito garantido"). Explicar o direito, os requisitos e os riscos.
- **Sem conselho individual definitivo:** o direito ao crédito depende de análise do caso concreto; o texto mostra a regra e o raciocínio.
- **Não citar clientes** (nem os que aparecem no site), nem valores ou situações reais de clientes. Exemplos numéricos são sempre ilustrativos e assim identificados.

### Estilo

- Português do Brasil, tom de consultor tributário experiente falando com quem cuida do fiscal e do financeiro: técnico, claro, direto, sem juridiquês.
- **Nunca use travessão (— ou –)**, em nenhuma parte do post. Use vírgula, dois-pontos, parênteses ou ponto final. O `build.py` recusa posts com travessão. O hífen comum (-) continua permitido.
- Evite vícios de texto gerado por IA: frases de efeito vazias ("Não é só X, é Y"), listas de três adjetivos, "Em resumo", "Vale ressaltar", "É importante destacar". Frases curtas e concretas.
- 1.200 a 2.000 palavras. O tamanho vem do conteúdo: não encha linguiça para chegar lá, e corte o que o leitor já sabe.
- Abrir com o problema do leitor (um crédito que a empresa deixa de aproveitar, um risco na fiscalização), não com definição.
- Subtítulos `##`, listas curtas, **um exemplo numérico ilustrativo** sempre que houver cálculo (refaça as contas com Python) e tabelas quando houver comparação.
- Linkar 2 a 4 posts relacionados do próprio blog (`/slug/`) quando existirem.
- Preencher o campo `faq` com 3 ou 4 perguntas que o leitor realmente faria e que o texto ainda não respondeu (bom para SEO e para o dado estruturado `FAQPage`).
- Terminar com um "o que fazer agora" prático (documentos a separar, o que conferir no SPED etc.). O convite para falar com a AC&FT já é inserido automaticamente: não repita.

### Revisão final (obrigatória, antes de abrir o PR)

Os posts são **publicados automaticamente às 11:45** se ninguém intervier. Depois de escrever, releia cada post como revisor:

1. Para **cada** número, alíquota, prazo, número de norma, de tema ou de processo citado, confirme na fonte oficial (WebFetch). Se não confirmar, corrija ou reescreva sem depender do número.
2. Refaça as contas dos exemplos com Python.
3. Confira que cada link em `fontes` abre e trata do assunto.
4. O que sobrar de dúvida vai para `checagem`. **Não use `rascunho: true`:** o post do dia vai ao ar no horário. Se restar dúvida relevante, reescreva o trecho de forma geral (sem a informação não confirmada), retire o trecho ou troque o tema por outro da mesma linha editorial.

### Pull Request

Título: `Post de DD/MM/AAAA`. No corpo: título, linha editorial, resumo em uma frase, os 5 posts mais próximos e por que o novo é diferente deles, os temas descartados por já terem post, trechos reescritos de forma geral por falta de confirmação (se houver) e a lista `checagem` copiada do arquivo.

### Publicação automática

`.github/workflows/auto-publicar.yml` faz o merge dos PRs `posts/...` às 11:45 de Brasília. A contagem começa quando a validação do PR passa: o job `espera` fica parado no ambiente `espera-publicacao` (cronômetro de 355 minutos em Settings > Environments) e o job `publicar` completa os minutos até as 11:45. O agendamento (cron) é só reserva, porque o GitHub o roda de 4 a 9 horas atrasado. Ficam de fora os marcados com a etiqueta `segurar`, os fechados e os que falharam na validação.

## Datas da Reforma (atualizado em 1º/01/2027)

- A cobrança de CBS, IBS e Imposto Seletivo começa em **1º de março de 2027**. Nunca escreva que começa em janeiro de 2027.
- PIS, COFINS e IPI continuam pelas regras atuais até **28 de fevereiro de 2027**.
- Base: acordo homologado no STF em 21/12/2026 (ADIs 8.053 e 8.071), Comunicado Conjunto RFB/CGIBS de 24/12/2026 e nota do Ministério da Fazenda de 29/12/2026. O julgamento do Plenário está pendente: antes de citar a data, confira se houve decisão nova.
- O texto da LC 214/2025 ainda traz 1º de janeiro de 2027 em vários artigos. Ao citá-los, explique o adiamento.
