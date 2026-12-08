# Brief comum dos blocos: home "Dia e noite"

Plano: `docs/planos/2026-12-07-home-dia-e-noite.md` (leia as seções 3, 4 e 5).
Worktree: `C:\Users\helio\OneDrive\Documentos\Repos\portfolio-dev\.claude\worktrees\home-dia-e-noite\frontend` (rode tudo daqui; caminhos abaixo são relativos a `frontend/`).
Stack: Next 16 (App Router), React 19, TypeScript, Tailwind 4 no resto do site. **Nos blocos da home não use Tailwind**: cada bloco é componente + CSS module próprio.

## O protótipo (a fonte da verdade visual)

Os artboards aprovados estão em HTML com estilo inline, nestes arquivos (leia o trecho do seu bloco):
- Desktop 1440: `C:\Users\helio\AppData\Local\Temp\claude\s\839839210669\scratchpad\canvas\project\Home5.dc.html`
- Celular 390: `C:\Users\helio\AppData\Local\Temp\claude\s\839839210669\scratchpad\canvas\project\Home5Celular.dc.html`

Eles usam `{{hole}}` e `<sc-for>` de um formato de protótipo: traduza para JSX com os dados reais. Copie medidas, cores, raios, espaçamentos e textos fixos do protótipo, com as correções abaixo.

## Já existe e você NÃO edita

- `components/home/home.css`: tokens em `[data-home]` (`--h-bg`, `--h-card`, `--h-card-2`, `--h-hover`, `--h-line`, `--h-line-2`, `--h-line-3`, `--h-line-hover`, `--h-ink`, `--h-muted`, `--h-subtle`, `--h-dim`, `--h-ease`), classes globais `.h-mono`, `.h-serif`, `.h-card` (cartão com hover de −2 px; use em `<a className="h-card ...">`), `.h-seta` (seta que anda no hover do link pai), keyframes `h-sobe`, `h-traco`, `h-aparece`, `h-pisca`, e o corte de animação em `prefers-reduced-motion`.
- `components/home/Sparkline.tsx` (`<Sparkline serie={number[]} atraso={s} />`) e `components/home/CofreIcone.tsx` (`<CofreIcone size radius />`).
- `lib/home/carregar.ts` (tipos `DadosColuna`, `ReelHome`, `DadosHome`), `lib/home/codigo.ts` (`Codigo`, `ehNoite`, `INICIO_DIA`, `INICIO_NOITE`, `milhar`), `lib/home/dados.ts` (`ProjetoHome`), `lib/busca.ts` (`buscarNoCofre`, `ItemBusca`, `normalize`).
- `app/rascunho-home/page.tsx` (monta os blocos; é ali que você vê o resultado) e `page.module.css`.
- `components/PageReveal.tsx`: ativa `data-reveal` (entrada com fade e 14 px). **Ponha `data-reveal` num invólucro**, nunca no mesmo elemento que tem `.h-card` (a transição do reveal deixa o hover lento).
- `components/MediaImg.tsx` para imagem que vem do /admin ou do Instagram.

## Regras

- Cores só pelos tokens. Texto nunca abaixo de `--h-subtle` (#8A8A8F). `#6E6E73` do protótipo vira `var(--h-subtle)`; `--h-dim` só em barra/traço.
- Fontes: Geist já é a fonte do `[data-home]`; números, palavras-chave e datas com `.h-mono`; "de dia"/"de noite" com `.h-serif`. Pesos disponíveis: Geist 400 a 800, Geist Mono 400 e 500.
- Copy em pt-BR, curta, **sem travessão (—)** em nenhum texto visível. Não invente número: campo `null` esconde o pedaço.
- Acessibilidade: `<a href>` e `<button>` de verdade, `aria-label` em botão só de ícone, SVG decorativo com `aria-hidden="true"`, gráfico com resumo em texto, alvo de toque ≥ 44 px no celular, foco visível (já vem do home.css).
- Movimento: só `transform` e `opacity` (e `background-color`/`border-color` no hover), easing `var(--h-ease)`, nada de bounce.
- Corte do celular: `@media (max-width: 899px)`. Teste em 375 px: nada pode criar scroll horizontal na página (trilhos rolam dentro de si).
- Server component por padrão; `'use client'` só onde há estado (busca, copiar e-mail).
- Não edite arquivo fora da sua lista. Não instale pacote. Não rode `next build` (outro agente pode estar rodando o dev).

## Como verificar o seu bloco

```
npx tsc --noEmit        # o único erro aceitável é de outro bloco que ainda não existe, ou LayoutProps em app/layout.tsx
npx eslint <seus arquivos>
```

Devolva: arquivos criados, o que ficou diferente do protótipo e por quê, e qualquer dado que faltou.
