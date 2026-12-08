# heliofilho.dev: home "Dia e noite" (v5) e aba Números

Branch: `feat/home-dia-e-noite` (worktree `.claude/worktrees/home-dia-e-noite`, base `origin/main@67d3527`)
Status: em revisão. Fases 0 a 4 feitas: a home nova está em /, /rascunho-home saiu, /numeros entrou no sitemap, CopyEmailButton e a variante "row" do CofreCard foram apagados (ProjectRow continua, /projetos usa). tsc, lint (app, components, lib, scripts) e build passam; /, /numeros, /cofre, /cofre/<slug>, /projetos, /media-kit, /newsletter, /sobre e /blog respondem 200. Fase 5 feita: revisor-profundo e design-critic rodaram e os achados objetivos foram corrigidos (script de números passa a contar todos os e-mails do autor: 712 commits; ano do cartão vem do JSON; data do alcance em UTC; sparkline visível com reduced-motion; prazo de 10 s no Oslinke; heatmap sem rolagem lateral entre 900 e 1180 px; padding duplo no celular; foco; alvos de 44 px; eixo dos meses; reels sem capa vira cartão de texto; textos). `next start` conferido sem erro no console. Fora desta entrega: Currículo na coluna (não há fonte), repositórios do trabalho no NUMEROS_PASTAS, projeto `oslinke` no site_projects de produção e os P3 da crítica visual. Desvio aceito: CopyEmailButton foi trocado por components/home/CopiarEmail.tsx. Nada commitado na feat/home-dia-e-noite. D3 testada: o Substack não preenche o e-mail pela URL, então ficou o botão "Assinar a newsletter no Substack ↗".

Protótipo aprovado: canvas https://claude.ai/artifact/PiSyBhs8eRE6HHqPpypqMr, página "Dia e noite (v5)" (artboards `Home5` e `Home5Celular`). A aba Números está na página "Dia e noite (v4)" (`Numeros`).
Referências: `docs/planos/2026-12-07-home-dia-e-noite-referencias.md`.

## 1. Decisões fechadas

| Tema | Decisão | Por quê |
|---|---|---|
| Base visual (07/12) | Estilo marclou.com: fundo quase preto, coluna fixa à esquerda, cartões discretos, destaque branco | Ele escolheu entre 13 referências; amarelo e adesivos foram vetados |
| O que é nosso (07/12) | "De dia C# e SAP, de noite Cofre". Busca por palavra do reels, régua de 24 h dos commits, ícones reais, último reels, Cofre com palavra-chave, heatmap do GitHub | Sem isso a home é réplica do Marc |
| Vetados (07/12) | Relógio/status online, "feito em BH", linhas de stack, adesivos, amarelo forte, anéis na home | Pedido dele; anéis ficam só na aba Números |
| v5 aprovada (07/12) | Régua como assinatura, Geist + Geist Mono, "De dia"/"De noite" em Instrument Serif itálico, no máximo 4 blocos em cartão | Aprovada no canvas |
| Copy | Sem travessão em texto visível, tom pessoal e curto | Memória `feedback-copy-style` |
| Números | Só número real. Sem fonte de dado, o campo some (não vira `[N]` nem número inventado) | Regra do design-studio |

**Decisões que este plano propõe (confirmar na aprovação):**

| # | Tema | Proposta | Alternativa |
|---|---|---|---|
| D1 | Trabalho "Workbench" sem commit | Guardar num commit na branch `feat/workbench-arquivado`, sem push, e voltar a `main` limpa | Descartar |
| D2 | Escopo do tema escuro | Só a home e `/numeros` agora. Cofre, projetos, blog e sobre ficam no tema claro atual e ganham plano próprio depois | Escurecer o site todo neste plano (dobra o trabalho) |
| D3 | Newsletter | O campo de e-mail leva para a página de assinatura do Substack com o e-mail preenchido (`/subscribe?email=`), em nova aba. O widget do Substack é iframe e não aceita o visual escuro. **Não verificado:** testar na fase 1 se o Substack preenche o campo; se não preencher, cai na alternativa | Botão "Assinar no Substack ↗" sem campo |
| D4 | Dados de código | Script local `npm run numeros` lê o `git log` dos repositórios e o calendário do GitHub (`gh api graphql`) e grava `frontend/data/codigo.json`, que vai no commit. A home mostra "atualizado em 7 dez", e não "há 2 h" | Buscar no GitHub a cada deploy com `GITHUB_TOKEN` (só enxerga repositórios públicos, então a régua perde os commits do trabalho) |
| D5 | Métrica dos projetos | Oslinke: DMs dos últimos 30 dias (`getMediaKitData().oslinke.dms`). Cofre: quantidade de páginas publicadas. Planilio: sem selo até existir fonte real | Campo de texto livre no /admin |

## 2. Diagnóstico

O que está errado na home atual (`frontend/app/page.tsx`, 340 linhas):
- É uma landing empilhada: faixa, hero centralizado, depois 8 seções numeradas (01 Instagram, 02 Projetos...). É a estrutura que o design-studio manda evitar em site pessoal.
- O seguidor que chega do reels querendo o link precisa rolar até o Cofre. A busca existe só dentro de `/cofre` (`CofreGrid.tsx:21`).
- A identidade é papel claro com sombra dura de carimbo, a linguagem que ele chamou de "fraca" em 07/12.

Erros que a v5 tinha e o código não pode repetir:
- Texto cinza `#6E6E73` dá 3,9:1 no fundo e 3,6:1 no cartão, abaixo de 4,5:1. Legenda pequena usa no mínimo `#8A8A8F`, e `#6E6E73` fica só em traço decorativo.
- "Atualizado há 2 h" era texto fixo. Tem que vir da data real do `codigo.json` (D4).
- O calendário do protótipo tem 352 dias. O script gera o ano completo.
- O caminho de quem é marca (mídia kit) sumiu na v5. Volta como link na coluna fixa.

O que reaproveitar:
- `lib/content.ts`: `getCofreItems` (tem `keyword`), `getProjects`, `getPosts`.
- `lib/oslinke.ts`: `getOslinkeData` (último reels com thumbnail, views e data; seguidores do Instagram), `getMediaKitData` (DMs, alcance diário, top reels, para a aba Números), `compactCount`.
- `lib/settings.ts`: redes e contagens, e-mail de contato.
- `components/CopyEmailButton.tsx` (ganha variante escura), `lib/useReveal.ts` / `PageReveal`.
- A normalização de busca de `app/cofre/CofreGrid.tsx` (sem acento, minúscula), extraída para `lib/busca.ts`.
- As fontes já carregadas no `layout.tsx` da `main`: Geist, Geist Mono e Instrument Serif (`--font-geist`, `--font-geist-mono`, `--font-instrument-serif`).
- Os assets: `levar-pro-pc/Claude outputs/tampa/fotos/avatar.jpg`, `.../icons/planilio.png` e `.../icons/oslinke.png`.

## 3. Direção

- **Quem chega:** o seguidor que viu um reels, no celular, querendo o link agora. Depois vêm o recrutador (currículo e projetos) e a marca (mídia kit).
- **Metáfora:** o dia dividido em dois turnos: o expediente de C# e SAP, e a noite do Cofre.
- **Nome:** Dia e noite.
- **Assinatura:** a régua de 24 h com os commits por hora, em faixas "de noite / de dia / de noite", e o "49%" como manchete. É dado real e nenhuma das 12 referências tem algo parecido.
- **Não vai ter:** relógio online, cidade, stack, adesivo, amarelo, gradiente, glow, anéis na home, número inventado.

## 4. Sistema visual

Tokens com escopo em `[data-home]` (não vazam para as páginas claras):

| Token | Valor | Papel | Contraste |
|---|---|---|---|
| `--h-bg` | `#0A0A0B` | fundo | |
| `--h-card` | `#151517` | cartão | |
| `--h-line` | `#232326` | borda de cartão | |
| `--h-line-2` | `#2A2A2D` | borda de campo e chip | |
| `--h-ink` | `#EDEDED` | texto principal e destaque | 16,9:1 no fundo, 15,6:1 no cartão |
| `--h-muted` | `#A1A1A6` | texto de apoio | 7,7:1 no fundo, 7,1:1 no cartão |
| `--h-subtle` | `#8A8A8F` | legenda, rótulo, data | 5,8:1 no fundo, 5,3:1 no cartão |
| `--h-dim` | `#4A4A50` | barras do dia na régua (não é texto) | |

- Tipografia: Geist (400/500/600/700/800) no texto e nos títulos, Geist Mono nos números, palavras-chave e datas, Instrument Serif itálico só em "de dia"/"de noite". Escala: nome 30/700 −0,03em; título do bloco de busca 24/700; manchete 56/800 −0,04em (48 no celular); título de seção 15/600; corpo 15; legenda 12 a 13. `font-variant-numeric: tabular-nums` no container.
- Forma: raio de 22 nos blocos, 18 nos cartões de projeto, 12 a 16 nos internos; borda de 1 px; sem sombra.
- Movimento: `cubic-bezier(.16,1,.3,1)`. Entrada de 700 ms com subida de 14 px e intervalo de 80 ms entre blocos (uma vez, `IntersectionObserver`). Barras da régua crescem com atraso de 25 ms por hora. Gráfico dos projetos se desenha em 1,4 s. Hover do cartão: −2 px e borda mais clara em 200 ms. Passar o mouse numa barra apaga as outras em 150 ms. Tudo some com `prefers-reduced-motion`.

## 5. Mapa de seções

| # | Bloco | Origem | Conteúdo real | Movimento | 375 px |
|---|---|---|---|---|---|
| 1 | Coluna fixa | nova | avatar, nome, bio com serifa, soma das redes, newsletter (D3), ícones das redes com contagem, Currículo, Copiar e-mail, **Mídia kit**, links Cofre · Projetos · Blog · Sobre | entrada | vira cabeçalho fixo (avatar, nome, Assinar) + bloco de bio no topo; o form vai para o fim |
| 2 | Busca do Cofre | nova | campo, chips das 5 palavras mais recentes, resultado ao vivo do primeiro item cuja `keyword` bate. Enter abre `/cofre/<slug>`; sem resultado, "Não achei. Ver o Cofre →" | cursor piscando no estado vazio; resultado entra com fade | chips em trilho com rolagem |
| 3 | Régua de 24 h | nova | % depois das 18h, barras por hora, faixas, total de commits, "atualizado em" (de `codigo.json`), link `/numeros` | barras crescem, hover isola a hora | 84 px de altura, rótulos curtos |
| 4 | Projetos | refazer | 3 projetos com status "No ar" de `getProjects` (conferir na fase 1 se Planilio, Oslinke e Cofre estão em `site_projects`; o que faltar entra pelo /admin, não por código), com ícone, selo (D5), resumo, gráfico de commits por mês; quadro "Também no GitHub" com os outros projetos publicados + "Os N repositórios ↗" | gráfico se desenha | trilho com rolagem, cartões de 264 px |
| 5 | Último reels | refazer | `oslinke.reels[0]` (thumbnail, legenda, data, views) ou o primeiro reel do /admin | play cresce no hover | proporção 4/5 |
| 6 | Do Cofre | refazer | 5 itens mais recentes: título, resumo, palavra | fundo da linha no hover | lista |
| 7 | GitHub | nova | contribuições do ano (desktop) ou das últimas 22 semanas com o total certo (celular) | quadrados aparecem da esquerda para a direita | 22 semanas |
| — | Blog | manter (condicional) | só se houver post: lista sem cartão com os 3 últimos | | lista |
| — | Redes, Parcerias, Contato, faixa de edição | cortar | redes viram a linha de ícones da coluna; parcerias vira o link Mídia kit; contato vira Copiar e-mail | | |

## 6. Arquitetura de arquivos

```
frontend/
  scripts/numeros-codigo.mjs          # D4: gera data/codigo.json
  data/codigo.json                    # horas[24], porMes{repo:[12]}, calendario[{data,n}], total, geradoEm
  lib/home/codigo.ts                  # lê e tipa codigo.json, calcula %, totais e janelas
  lib/home/dados.ts                   # textos fixos (bio, títulos), mapa slug -> ícone e repo
  lib/busca.ts                        # normalize() extraído do CofreGrid
  public/home/avatar.jpg, planilio.png, oslinke.png
  components/home/
    home.css                          # tokens [data-home] e keyframes (só a fundação mexe)
    Coluna.tsx + Coluna.module.css               # bloco 1
    BuscaCofre.tsx + BuscaCofre.module.css       # bloco 2 (client)
    Regua.tsx + Regua.module.css                 # bloco 3
    Heatmap.tsx + Heatmap.module.css             # bloco 7
    Projetos.tsx + Projetos.module.css           # bloco 4
    Sparkline.tsx                                # primitiva (fundação)
    ReelsCofre.tsx + ReelsCofre.module.css       # blocos 5 e 6
  app/rascunho-home/page.tsx          # monta tudo, noindex (só eu mexo)
  app/numeros/page.tsx + components/numeros/*    # fase 3
```

Quem toca o quê na fase 2: cada `secao-builder` só cria o seu componente e o seu `.module.css`. `home.css`, `lib/home/*`, `Sparkline.tsx` e a página são meus.

## 7. Fases

### Fase 0: Terreno
- Passos: com o ok da D1, `git switch -c feat/workbench-arquivado`, commit de tudo que é WIP (menos `levar-pro-pc/`, que vai para `.gitignore` ou fica fora do repo), volta para `main`. `git worktree add -b feat/home-dia-e-noite .claude/worktrees/home-dia-e-noite origin/main`, `npm ci` em `frontend/`.
- Pronto quando: `git -C .claude/worktrees/home-dia-e-noite status --short` vazio; `git log -1 --format=%h` = `67d3527`.

### Fase 1: Fundação (eu)
- Arquivos: `scripts/numeros-codigo.mjs`, `data/codigo.json`, `lib/home/*`, `lib/busca.ts`, `components/home/home.css`, `components/home/Sparkline.tsx`, `public/home/*`, `app/rascunho-home/page.tsx` (com `robots: { index: false }`), `package.json` (script `numeros`).
- Passos: o script recebe a lista de pastas de repositórios e o usuário do GitHub; grava as horas (fuso de São Paulo) e os commits por mês por repositório no ano corrente; o calendário vem de `gh api graphql` (contributionsCollection). `CofreGrid` passa a importar `normalize` de `lib/busca.ts`.
- Pronto quando: `npm run numeros` gera `codigo.json` com `horas.length === 24` e `calendario.length >= 365`; `npx tsc --noEmit` sem erro; `/rascunho-home` responde 200 com `<meta name="robots" content="noindex">`; `/cofre` continua filtrando por palavra.

### Fase 2: Blocos (4 `secao-builder` em paralelo, depois 1)
- Onda A: Coluna, BuscaCofre, Regua + Heatmap, Projetos. Onda B: ReelsCofre (+ Blog condicional).
- Cada um recebe `docs/planos/2026-12-07-home-dia-e-noite-brief-secoes.md` (escrito na fase 1), a sua linha do mapa, os seus arquivos e o print do artboard correspondente.
- Pronto quando (por bloco): `npx tsc --noEmit` e `npm run lint` sem erro; montado em `/rascunho-home`, print a 1440 e 375 bate com o artboard; `document.documentElement.scrollWidth <= 375` no celular; nenhum "—" nos arquivos novos (`rg "—" frontend/components/home`); busca: digitar "ninite" mostra o item e Enter abre `/cofre/<slug>`, digitar "xyz" mostra o estado vazio; Tab percorre campo, chips, resultado e links na ordem visual.

### Fase 3: Aba Números (`/numeros`)
- Arquivos: `app/numeros/page.tsx`, `components/numeros/*`.
- Conteúdo: a versão aprovada do artboard `Numeros`. Redes (seguidores reais), alcance diário (`getMediaKitData().dailyReach`), funil do Oslinke (comentários, DMs e cliques), top reels, e o código (anéis, régua completa, ano do GitHub). Bloco sem dado some. Cada número leva a fonte e "atualizado em".
- Pronto quando: tsc, lint e `npm run build` passam; com `OSLINKE_API_URL` vazio a página abre e mostra só o código; print a 1440 e 375.

### Fase 4: Troca
- Passos: `app/page.tsx` passa a montar os blocos (sem `Header` e `Footer` do tema claro), com o `revalidate` atual (1800). `/rascunho-home` é apagada. `/numeros` entra no `sitemap.ts`. Os metadados da home são revistos (título e descrição com "dia e noite"). Grep pelos componentes que só a home usava (`ProjectRow`, `CofreCard variant="row"`) antes de apagar qualquer um.
- Pronto quando: `npm run build` passa; `/`, `/numeros`, `/cofre`, `/cofre/<slug>`, `/projetos`, `/media-kit` e `/newsletter` respondem 200 no `next start`; nenhum import quebrado (`rg "rascunho-home" frontend`).

### Fase 5: Revisão e entrega
- 7a `helio-dev:revisor-profundo` contra este plano; 7b `/code-review high`; 7c `design-critic` em 1440 e 375 na home e em `/numeros`; 7e build. Prints antes e depois, altura da página.
- PR para `main`. Merge e deploy só com o ok dele, e depois de resolver a Vercel pausada (402).

## 8. Comandos de verificação

Na worktree, pasta `frontend/` (nunca com `next dev` aberto na mesma pasta durante o build):

```
npx tsc --noEmit
npm run lint
npm run build
npm run start   # porta 3000, para os prints e os 200
```

Sem `.env.local`, o conteúdo cai no seed (`lib/contentSeed.ts`) e o Oslinke volta vazio; os blocos de reels e números têm que aguentar isso. Prints pelo navegador do app em 1440 x 900 e 375 x 812 de `/rascunho-home` (fase 2) e de `/` e `/numeros` (fases 4 e 5).

## 9. Riscos e cuidados

- **Produção:** a Vercel está pausada (402). Nada vai ao ar sem resolver isso e sem o ok.
- **SEO:** a home perde texto (as seções 01 a 08). O `h1` continua sendo o nome, e os títulos e o `metadata` são revistos na fase 4. `/rascunho-home` fica com noindex.
- **Dois temas:** a home escura e as páginas claras convivem até o próximo plano (D2). Os tokens ficam em `[data-home]` para não vazar.
- **Dados:** Oslinke fora do ar não pode derrubar a home; todo bloco ao vivo tem fallback ou some. O `codigo.json` envelhece se o script não rodar; a data aparece na tela, então o atraso fica honesto.
- **Privacidade:** a régua mostra só hora e contagem, nunca o nome de repositório do trabalho nem a mensagem do commit.
- **Acessibilidade:** busca com `<label>` e `role="combobox"`/`aria-expanded`; régua com resumo em texto ("49% dos commits depois das 18h"); alvos de toque de 44 px no celular.
- **Performance:** a home é server component; só a busca e o botão de copiar são client. Thumbnail do reels via `MediaImg`.

### Fase 6: Site inteiro no escuro (pedido do Hélio em 2026-12-07, revoga a D2)
- Motivo: ao clicar no Cofre ou em outra página o site voltava para o visual claro antigo.
- Passos: os tokens do Tailwind em `globals.css` passam para os valores escuros da home (fundo #0a0a0b, cartão #151517, texto #EDEDED, cinzas #A1A1A6 e #8A8A8F, linhas #232326). Os títulos passam para Geist (a serifa fica só em "de dia/de noite"); a cor de destaque some e os links ficam em tinta. Os tons pastel viram tons escuros discretos, e as sombras duras e bordas pretas somem. `Header` e `Footer` ganham a cara da home (avatar, nome, Cofre · Projetos · Blog · Números · Sobre, Assinar no Substack). O /admin continua claro (classe `tema-claro` com os tokens antigos).
- Ícone da aba: a foto de fundo amarelo (`public/home/avatar.jpg`) recortada em círculo vira `app/icon.png` e `app/apple-icon.png`; sai o `app/icon.svg`.
- Feito em 2026-12-07: tokens, títulos, Header, Footer, ícone, títulos das abas ("Página · Hélio Filho") e o cartão de newsletter (o iframe claro do Substack ficou só na /newsletter; nos posts e itens do Cofre virou botão). tsc, lint e build passam; sem rolagem lateral a 375; /admin claro.
- Pronto quando: /cofre, /cofre/<slug>, /projetos, /projetos/<slug>, /blog, /sobre, /media-kit, /newsletter e a 404 abrem no escuro, sem texto escuro sobre fundo escuro, sem rolagem lateral a 375, e o /admin continua legível; tsc, lint e build passam.

## 10. Fora de escopo

- ~~Tema escuro em cofre, projetos, blog, sobre e mídia kit (D2).~~ Entrou na fase 6.
- Newsletter listada do Substack: feita em 2026-12-07 (lib/substack.ts lê o feed RSS, bloco "Da newsletter" na home com as 3 últimas edições, some se o feed falhar).
- Grade completa de projetos, tweets e health: dependem de resposta do Hélio.
- Busca com cmdk e sinônimos (a primeira versão só casa palavra e título).
- Métrica do Planilio enquanto não houver fonte.
- Resolver a Vercel pausada e o Railway.
- As ideias do `marc-lou-ideias-br.md` (faturamento verificado e as outras).
