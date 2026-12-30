# Blog: guia para quem prepara um post

Para o agente de IA que vai ajudar o João a publicar. Leia inteiro antes de escrever.

## O acordo

**O João conta, você edita.** As ideias, histórias, opiniões e números são dele. Você organiza, pergunta,
corta, cria a peça interativa e traduz.

**Só o João publica.** Publicar é fazer merge de um PR com `draft: false`. Pedir um post não autoriza isso;
só vale um ok dele depois de ver o texto pronto. Sem esse ok, deixe `draft: true`.

**O repositório é público.** Rascunhos, comentários e PRs podem ser lidos por qualquer pessoa. Nada
sigiloso, de cliente ou ainda não anunciado entra aqui, nem marcado como rascunho. Na dúvida, pergunte ao
João fora do repositório.

## Nunca invente

Número, data, história, sentimento, opinião, citação, resultado de teste, nome de pessoa. Se o João não
disse e você não consegue conferir numa fonte, escreva a dúvida no lugar:

```
Levei [confirmar: quanto tempo?] para achar o erro.
```

Um post com `[confirmar:` não pode ser publicado: o build falha. Não troque a marca por algo vago
("algum tempo") para passar.

Fato específico, número ou afirmação de terceiros tem fonte com link. O que você mediu na peça ou no código,
diga como mediu.

Se uma explicação técnica é sua, e não dele, escreva sem primeira pessoa e ponha na lista do que ele precisa
conferir. "Achei", "percebi" e "decidi" só valem para o que ele contou.

## A conversa

Comece pelo que ele mandou: áudio, notas, rascunho, commits. Se o post fala de um projeto, leia também o README
e o código dele, e diga ao João o que veio dali. Leia tudo e pergunte só o que falta, de duas a
quatro perguntas por vez. As que mais rendem:

- O que te incomodou a ponto de começar isso?
- O que você tentou primeiro e não deu certo?
- Que número, tela ou trecho mostra que funcionou, ou que não?
- Em que ponto alguém da área discordaria de você?
- O que você ainda não sabe?
- Para quem você contaria isso, e o que essa pessoa já sabe?

Sem ter com quem falar, escreva só o que as notas sustentam, com `[confirmar: ...]` nas lacunas, e entregue a
lista de perguntas: no PR ou, sem PR, na sua resposta.

## A voz

Primeira pessoa, como quem conta para um colega curioso. É mais solta que a do portfólio: PRODUCT.md pede
foco em resultado de negócio, e aqui o assunto pode ser só interessante.

- Guarde as frases dele que têm graça, mesmo imperfeitas. Corrija gramática, não personalidade.
- Comece pelo acontecimento. Em três frases o leitor sabe o que foi feito e por que se importar.
- Escreva como ele fala: frases que se desenvolvem com vírgula, "porque", "então" e "mas", com o motivo junto do
  fato. Nada de frase curta de efeito, uma depois da outra ou fechando parágrafo, e poucos dois-pontos. O post do LS Labs
  (`src/content/blog/lslabs/pt-br.mdx`) é a referência de tom.
- Mostre o erro e o viés: "prefiro a minha, mas fui eu que fiz".
- Termine no que sobrou de útil. Não acrescente moral nem resumo; uma opinião dele para fechar pode ficar.
- De 800 a 1.500 palavras, em geral. Menos, se a ideia couber em menos.

**Corte ao reler,** porque soa a IA: "não é só X, é Y"; trincas de adjetivos; pergunta retórica respondida na
frase seguinte; "no mundo atual", "vamos mergulhar", "é importante notar"; travessão em toda frase; negrito
em toda linha; seção chamada "Conclusão"; elogio ao próprio assunto. Leia em voz alta: se o João não falaria
assim, reescreva.

## A peça interativa

Todo post publicado tem pelo menos uma. Para achar a sua, complete: *"o leitor só entende ___ quando mexe em
___"*. Se ela servisse a outro post sem mudar nada, é enfeite.

Costuma funcionar: um parâmetro que muda um resultado, um antes e depois, uma simulação pequena, os dados
reais para explorar. Vídeo e imagem ajudam, mas não contam como peça. Se ela depende de algo ainda não
confirmado, faça mesmo assim, diga na legenda que é simulação e avise o João.

Ela mora na pasta do post, como `.astro`, com um custom element (veja `src/content/blog/modelo/Demo.astro`).
Vai dentro de `<Piece alt="..." caption="...">`, onde `alt` diz o que ela mostra e `caption`, o que notar.
Os dois são texto entre aspas, nunca `{...}`, porque também formam a versão em Markdown. Os rótulos chegam
por props, para servir a todos os idiomas. Para um controle deslizante, use a classe `piece-control`.

Dê ao custom element um nome só deste post: `blog-knot` é do modelo. Se houver conta, ponha-a num `.ts` ao
lado e use a mesma no servidor e no script. O Playwright já está no projeto para conferir a lista abaixo.

- [ ] Parada e sem JavaScript, ela já diz alguma coisa.
- [ ] Funciona com o teclado e com o dedo, em 360 px de largura.
- [ ] O valor que muda também aparece em texto.
- [ ] Nada se move sozinho com `prefers-reduced-motion`.
- [ ] Cores, fontes e espaços vêm de `src/styles/tokens.css`. Sem biblioteca nova.
- [ ] O cálculo está certo: confira contra um caso conhecido e diga o que foi simplificado.

## Ser encontrado

- Antes de escrever, anote a pergunta que alguém digitaria e este post responde. Responda cedo, com palavras
  que a pessoa usaria.
- O título diz o que há no texto. Curioso, sim; isca, não.
- `description` é a frase do Google e da lista: de 50 a 160 caracteres, sem repetir o título.
- Link para o projeto, para outros posts e para as fontes, com texto que diz aonde leva.
- `slug` curto, com as palavras principais. Depois de publicado, não muda.
- Imagem com `![descrição](./arquivo.png)`, na pasta do post. A de compartilhamento é gerada do título.

## Idiomas

O original é em português ou inglês, no idioma em que o João contou. Traduza depois que ele aprovar o
original. Adapte exemplos, piadas e unidades, e traduza `title`, `description`, `slug`, rótulos da peça e
texto alternativo. Correção no original vale para as traduções, com `updatedAt` em todas. Uma tradução pode
faltar; a lista mostra o original e avisa o idioma.

## Passo a passo

1. Copie `src/content/blog/modelo/` para `src/content/blog/<chave>/`. A chave é interna e não muda. Deixe só
   o arquivo do idioma original: `pt-br.mdx` ou `en.mdx`.
2. Preencha o topo do arquivo:

   | Campo | |
   |-|-|
   | `title` | até 90 caracteres, sem emoji nem setas: a imagem de compartilhamento não os desenha |
   | `description` | de 50 a 160 caracteres |
   | `slug` | minúsculas, números e hífens |
   | `publishedAt` | `AAAA-MM-DD`; a data de hoje no rascunho, acertada no merge |
   | `updatedAt` | opcional, quando o conteúdo mudar |
   | `original` | `true` em exatamente um idioma |
   | `draft` | `true` até o ok do João |
   | `project` | opcional: `name` de `work.projects` ou `openSource.repos` em `src/i18n/locales/` |

3. Escreva, crie a peça e veja com `pnpm dev`. `<Piece>` e `<Note label="...">` já estão disponíveis; só a sua
   peça precisa de `import`.
4. Confira: `pnpm test`, `pnpm check`, `pnpm lint`, `pnpm test:site` e `pnpm test:prod`. O `test:site` gera o site com o seu
   post, mas só examina o modelo: abra a sua página também. Os 7 avisos do `lint` em `portfolio.css` são antigos.
5. Abra um PR só com o post. No texto, ponha o link da prévia da Vercel, as perguntas em aberto e a lista de
   tudo o que o João precisa conferir: números, datas, opiniões e frases que você reescreveu muito.
6. Ajuste até ele aprovar, resolva os `[confirmar: ...]` com as respostas dele e traduza.
7. Com o ok explícito para publicar, ponha `draft: false` em cada idioma aprovado e acerte `publishedAt`. O
   merge coloca no ar.
