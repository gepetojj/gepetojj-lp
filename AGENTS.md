# gepetojj.com

Site pessoal de João Nobre (gepetojj): portfólio de uma página e blog, em português, inglês e espanhol.
Astro 6 estático, na Vercel. Sem framework de interface.

## Antes de mexer

- **Blog, ou qualquer pedido de post:** leia [docs/blog.md](docs/blog.md). Um pedido de post não autoriza publicar.
- **Visual:** [DESIGN.md](DESIGN.md). **Texto do portfólio:** [PRODUCT.md](PRODUCT.md).
- **Página de projeto em subdomínio:** [docs/ecossistema.md](docs/ecossistema.md).

## Onde fica

- `src/content/blog/<chave>/<idioma>.mdx`: posts, com as peças interativas ao lado.
- `src/lib/blog/`: regras de publicação, escolha de idioma, feeds. Funções puras, com testes ao lado.
- `src/i18n/locales/`: todo texto de interface, nos três idiomas.
- `src/styles/tokens.css`: cores, fontes e espaços. Não use valores soltos.

## Comandos

- `pnpm dev`: desenvolvimento, com rascunhos visíveis.
- `pnpm test`: regras do blog. `pnpm test:site`: o site gerado, com rascunhos.
- `pnpm test:prod`: o site de produção; confere que nenhum rascunho vaza.
- `pnpm check` e `pnpm lint`: tipos e estilo (`lint` também corrige).
- `pnpm build`: falha se um post quebrar uma regra.
