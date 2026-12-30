# Blog do gepetojj.com: design

Aprovado em 30/12/2026, com o fluxo "você conta, o agente edita".

## Intenção

Um blog pessoal em que o João publica, de tempos em tempos, sobre temas e projetos que acha
interessantes. O portfólio resume o que ele faz; o blog mostra como ele pensa. Referência de conteúdo:
[Evolving a coding font for astigmatism](https://healeycodes.com/evolving-a-coding-font-for-astigmatism):
pessoal, franco sobre os próprios vieses, com cada visual sustentando um ponto do texto.

**Objetivos**

- Textos do João, com a voz dele, com mídia interativa que ajuda a entender.
- Agentes de IA preparam o post inteiro (edição, mídia, tradução) a partir do que ele conta.
- Português, inglês e espanhol.
- Ser encontrado no Google, em redes sociais e em buscadores de IA, reforçando um único João Nobre.

**Fora de escopo:** comentários, newsletter, painel de edição, busca, tags.

**Seria um fracasso se:** os posts parecessem escritos por IA; um agente inventasse um número, uma
história ou uma opinião; algo fosse ao ar sem o ok do João; a interação fosse enfeite.

## Como funciona

**Lista (`/blog`, `/en/blog`, `/es/blog`).** Link no menu. Posts por data, título grande e uma frase, sem
grade de cartões. Cada post aparece uma vez: no idioma do leitor, se houver, ou no idioma original, com o
idioma indicado. Os três mais recentes aparecem na página inicial. Enquanto não houver post publicado, não
há link, lista nem seção: o blog pode ir ao ar antes da estreia.

**Post.** Coluna de leitura no visual do site, com data, tempo de leitura, código, notas e imagens. No fim,
o projeto citado, até dois outros posts e a assinatura do laço. A linha que percorre o portfólio não
entra no post: cada post tem a própria peça.

**Peça interativa.** Pelo menos uma por post, feita para o assunto. Funciona com toque e teclado, respeita
movimento reduzido e mostra um estado parado que já faz sentido sem JavaScript.

**Idiomas.** Um idioma original por post (português ou inglês); traduções opcionais, cada uma com endereço
próprio traduzido. O seletor do post só mostra as versões que existem.

**Agentes.** `docs/blog.md` guarda a voz, o passo a passo e os limites. O João manda áudio, notas ou rascunho;
o agente pergunta o que falta, edita, cria a peça, traduz e abre um PR. O link de prévia mostra o post.
O merge, feito ou autorizado pelo João, publica. O agente marca com `[confirmar: ...]` tudo o que o João
não disse, e o site se recusa a publicar um post com essa marca.

**Descoberta.** Título, descrição e imagem de compartilhamento por post; dados estruturados de artigo;
autoria unificada num só identificador nos três idiomas; RSS por idioma; mapa do site com data de
atualização; versão em Markdown de cada post e `llms.txt`.

**Estreia.** Um post real feito com o João, de preferência sobre o LS Labs. Depende do relato dele.

## Restrições

- Astro 6, site estático na Vercel. Sem framework de interface: scripts próprios, como no resto do site.
- Regras de DESIGN.md e PRODUCT.md, exceto a voz: no blog ela é em primeira pessoa e mais solta.
- WCAG 2.1 AA.
- O repositório é público: rascunhos e PRs podem ser lidos por qualquer pessoa.

## Caminhos

1. **Arquivos MDX no repositório (escolhido).** O agente só precisa de acesso ao repositório; a peça vive ao
   lado do texto; prévia e histórico vêm de graça. Em troca, publicar exige um commit.
2. **CMS (Notion, Sanity).** Bom para escrever à mão, mas a peça interativa fica longe do texto e há mais um
   serviço para os agentes acessarem.
3. **Banco e API próprios.** Qualquer agente publica por HTTP, ao custo de autenticação, painel e manutenção
   para um volume pequeno.

Sobre o texto, o João escolheu contar e deixar o agente editar, em vez de escrever tudo ou delegar tudo.

## Decisões minhas, para conferir

- Publicar é o merge. Rascunhos (`draft: true`) aparecem só em desenvolvimento e nas prévias, com `noindex`.
- As regras valem no próprio build, então um post incompleto derruba a prévia e o deploy.
- O RSS leva resumo e link, porque a peça interativa não funciona em leitores de feed.
- Quem constrói decide: tamanhos exatos, textos de interface e desenho da imagem de compartilhamento.
