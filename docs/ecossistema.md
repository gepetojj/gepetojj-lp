# Ecossistema gepetojj: guia para páginas de projeto

Para quem vai criar a página de um projeto em `projeto.gepetojj.com`, pessoa ou agente de IA.
O objetivo é que alguém saia de [gepetojj.com](https://gepetojj.com), entre no projeto e sinta a
mesma mão, sem ver a mesma página.

O sistema do portfólio está em [DESIGN.md](../DESIGN.md). Este guia diz o que levar dele e o que
deixar lá.

## A essência

**Cada página tem uma linha, e a linha sai do assunto.**

No portfólio, é o traço da marca: laça o retrato, percorre os projetos e termina desenhando o J e o P.

A linha faz três coisas: aparece na primeira tela, acompanha a leitura e termina em algo com
sentido. Se ela puder ir para outro projeto sem mudar nada, ainda é enfeite.

Para achar a do seu projeto, complete: *"este produto pega ___ e transforma em ___"*. A linha é o
caminho entre as duas lacunas. Exemplos de partida, não prontos: a fala que vira decisão (umo), a
pergunta que chega à fonte (DocMax), a curva de consumo que vira previsão (FERCEN).

## O que é igual, o que é livre

| | Igual em todas | Livre em cada uma |
|-|-|-|
| Cor | Base grafite, texto creme, uma única cor de destaque | A cor de destaque, se o produto já tiver uma. Sem uma, use brasa |
| Letra | Uma grotesca neutra, títulos enormes em peso 400 ou 500 | A família. O padrão é Schibsted Grotesk |
| Mono | Só para código, comandos e nomes técnicos | |
| Imagem | O produto real, grande, cedo na página | Captura, vídeo curto ou demonstração que funciona |
| Movimento | A linha e no máximo mais um gesto | Qual é o gesto |
| Texto | Frases curtas, uma ideia por tela, limites ditos com honestidade | O tom técnico do assunto |
| Layout | Capa com título, uma frase e a ação à vista | Todo o resto |
| Assinatura | O laço no rodapé, com link de volta | |

**Não leve do portfólio:** o retrato, o nome gigante, o laço percorrendo a página e a capa inteira em
brasa. São a identidade da pessoa. O projeto tem a dele, inclusive logo e favicon próprios.

## Para começar

1. Copie [`src/styles/tokens.css`](../src/styles/tokens.css) e apague `--text-name` (e os blocos
   `@media` que só mudam esse valor). `@theme static` é do Tailwind 4; sem Tailwind, troque por `:root`.
2. Se o produto tiver cor própria, mude `--color-accent`, `--color-accent-hi`, `--color-accent-ink`,
   `--color-focus` e `--color-field`. O resto fica.
3. Carregue Schibsted Grotesk 400 e 500 e, só se houver código, JetBrains Mono 500.
4. Desenhe a linha antes das seções. Ela decide a composição.

Contrastes já medidos (mínimo para texto comum: 4,5):

| Par | Contraste |
|-|-|
| Creme (`ink`) sobre grafite (`paper`) | 16,4 |
| Texto secundário (`ink-2`) sobre grafite | 10,0 |
| Texto discreto (`muted`) sobre grafite | 6,7 |
| Brasa sobre grafite, e grafite sobre brasa | 6,7 |
| Creme sobre brasa | **2,5: nunca em texto** |

Trocou a cor de destaque? Meça de novo.

## A assinatura

É o que liga as páginas. Vai no rodapé, pequena, sempre com o link. O traço herda a cor do texto e o
grão é brasa, **mesmo que o projeto tenha outra cor**. Se o rodapé for brasa, o grão passa a creme.

```html
<a class="assinatura" href="https://gepetojj.com">
  <svg viewBox="12 2 42 60" height="24" fill="none" aria-hidden="true">
    <path d="M32 5V56H23C9 56 9 39 32 32C55 25 55 8 41 8H32" stroke="currentColor" stroke-width="6" />
    <circle cx="32" cy="32" r="3.6" fill="oklch(70% 0.19 42)" />
  </svg>
  Um projeto de gepetojj
</a>
```

```css
.assinatura {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  color: inherit;
}
```

Se for um produto da Link Soluções, diga isso ao lado. Se não for, não diga. Fora do rodapé, o laço não
aparece: no topo fica o logo do projeto.

Do lado de cá, o projeto entra em `work.projects` nos três arquivos de `src/i18n/locales/`, e a
captura em `src/data/work-preview-images.ts`.

## Barra de qualidade

A página só vai ao ar quando tudo isto for verdade:

- [ ] A linha só faz sentido neste projeto.
- [ ] Em cinco segundos dá para dizer o que o produto faz e para quem.
- [ ] O produto real aparece até a segunda tela.
- [ ] Título, frase e ação cabem sem rolar em 1280 × 800 e em 390 × 844.
- [ ] Todo número e toda promessa têm fonte. O que o produto ainda não faz está dito.
- [ ] Funciona de 360 a 1920 px, sem rolagem lateral e sem a linha cruzar texto.
- [ ] Com movimento reduzido, a linha aparece pronta e parada. Sem JavaScript, o conteúdo está todo lá.
- [ ] Dá para usar só com o teclado, com foco visível.
- [ ] O scroll se mantém em 60 quadros por segundo num celular comum.
- [ ] Título, descrição, favicon e imagem de compartilhamento são próprios.
- [ ] A assinatura está no rodapé e o link funciona.

**Sinais de que ficou genérico:** degradê roxo e azul, grade de cartões com ícones, etiqueta em
maiúsculas acima dos títulos, janela de navegador desenhada, brilho sem motivo, número inventado,
depoimento sem nome.

## Referências

| Página | A linha | Começa | Termina |
|-|-|-|-|
| [gepetojj.com](https://gepetojj.com) | O laço: o traço da marca | Laçando o retrato | Desenhando o J e o P |
| [LS Labs](https://lslabs.gepetojj.com) | O aperto: um sinal de rádio | No botão que o visitante aperta | Acendendo o LED, que vira a última seção |
| [Motion Kit](https://motionkit.gepetojj.com) | A passagem: um traço que atravessa os cortes | Sublinhando a frase da capa | Sob a frase que o visitante escreve |

O que aprender com o LS Labs, sem copiar o desenho:

- **A linha usa dados reais.** Os pulsos saíram do próprio simulador, e a página diz isso.
- **A linha muda com o assunto.** Ela é fio, vira pulso, acaba na antena e volta do ruído no receptor.
- **O visitante participa.** O botão dispara o sinal e o traço pode ser medido. Quem só rola também vê tudo.

O que aprender com o Motion Kit, sem copiar o desenho:

- **A linha entra no produto.** Em cada filme ela assume uma forma que já está no quadro, e o vídeo começa dali.
- **A página segue a regra do produto.** A skill manda algo atravessar todo corte, e a linha faz isso entre as seções.
- **O fim devolve a vez.** A linha termina num campo em branco, e o visitante sai com o próprio pedido copiado.

Falta testar os dois em celular físico e no Safari.

Páginas de projeto anteriores a este guia não servem de modelo. Quando uma nova passar na barra de
qualidade, acrescente uma linha à tabela.

## Pedido pronto para um agente

> Leia `docs/ecossistema.md` e `src/styles/tokens.css` do repositório gepetojj-lp. Veja as páginas da
> seção Referências pelo método, sem repetir a linha nem a composição delas. Vou criar a página de
> **[projeto]**, que pega **[entrada]** e transforma em **[resultado]**, para **[público]**. A ação
> principal é **[ação]**. Antes de escrever código, proponha três linhas diferentes que só fariam
> sentido neste projeto, dizendo onde cada uma começa, como acompanha a leitura e em que termina. Depois
> que eu escolher, construa e confira a barra de qualidade item por item.
