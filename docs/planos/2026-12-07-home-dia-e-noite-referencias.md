# Home "dia e noite" — referências (2026-12-07)

Método: abri cada página com WebFetch (só texto: estrutura, números, rótulos). Cor, tipo e microinteração NÃO foram vistos em pixel; onde falo de medida ou cor é sugestão minha, marcada como "proposta". Cores/Inter do marclou vêm da descrição do usuário, não da minha verificação.

## Referências

### 1. marclou.com — https://marclou.com
Verificado: sim (texto)
O que é: home-hub do Marc Lou. Ordem: avatar + nav (Newsletter, Tweets, Health) + botão Subscribe; bio de uma frase com números ("zero employees, 90% margins"); redes com contagem de seguidores; gráfico de receita 12 meses; grade de 43 startups (logo, nome, 1 linha, MRR, selos "Sold"/"Shut down"); heatmap do GitHub (5.239 contribuições); newsletter/tweets/vídeos como listas com miniatura; livro; saúde; viagens.
Princípio: tudo é lista de itens com um número à direita; o número é o conteúdo, não decoração. Selos de estado ("Sold", "Shut down") dão honestidade e ritmo.
Aplicar: Planilio/Oslinke/Cofre em linhas com ícone real + 1 linha + número (acessos, buscas). Selo de estado (ativo, beta). Risco: é o seu molde-base; se tudo for igual (ordem, blocos) vira clone. Mantenha só o princípio "número à direita".

### 2. marclou.com/health — https://marclou.com/health
Verificado: sim
O que é: dashboard pessoal datado ("Monday, Dec 7"): 3 números grandes (Sleep, Recovery, Strain), depois seções empilhadas, cada uma com número-manchete + gráfico. Heatmap de treinos com legenda "rest → all-out". Gráfico de bedtime/wake-up num eixo 18h–10h.
Princípio: cada seção abre com UM número grande e depois a prova (gráfico). O eixo noturno (18h–10h) é um jeito natural de mostrar rotina que cruza meia-noite.
Aplicar: a aba "Números" copia essa espinha: manchete "49% dos commits depois das 18h" + histograma das 24h. Use eixo que começa às 18h para a "noite" ficar contínua. Não copie anéis Whoop; seus anéis são de métricas de audiência.

### 3. levels.io — https://levels.io
Verificado: sim (levels.io/open deu 404; a página de stats fica em outra rota linkada na nav)
O que é: home que é um índice de posts, com ordenação por mais recente/visualizações/30 dias e filtro por tipo (blog, X, longform, podcast), alternância lista/cards, e assinatura de e-mail repetida duas vezes, com contador "192.175 leem por e-mail". Itens fixados + arquivo por mês.
Princípio: ordenar/filtrar é o produto da home; o contador de inscritos é a prova social; posts agrupados por mês dão ritmo.
Aplicar: no bloco do Cofre, ordenação "mais buscado 30 dias / mais recente". Contador de newsletter ao lado do campo de e-mail. Repetir o form de e-mail só no fim.

### 4. cal.com/open — https://cal.com/open
Verificado: sim
O que é: página de "open startup": manchetes (reservas, inscritos), gráficos mensais, DAU 28 dias, equipe, moral. FAQ diz que dados atualizam de hora em hora e que a última barra é mais clara porque o período não fechou.
Princípio: a barra do período incompleto é desenhada mais clara. Dado ao vivo honesto = rótulo de frescor + marca do que é parcial.
Aplicar: mês corrente e hora corrente do histograma de commits em opacidade menor; "atualizado há X min" discreto (não é relógio de status, é frescor do dado).

### 5. trustmrr.com — https://trustmrr.com
Verificado: sim (parcial, não vi a busca)
O que é: leaderboard "Top 100" com colunas #, Startup, Founder, MRR, crescimento MoM; cards com 3 métricas (receita, preço, múltiplo); selo "verificado por Stripe, checado de hora em hora".
Princípio: tabela densa de colunas curtas e alinhadas funciona como prova; o selo de verificação ("dado puxado da fonte") vale mais que o número.
Aplicar: aba Números com tabela dos seus 3 produtos e das redes: Fonte | Valor | Variação 30d, com "via API do Instagram / GitHub" por linha.

### 6. openstatus.dev — https://www.openstatus.dev
Verificado: sim (é landing de SaaS, por isso só 1 princípio)
O que é: landing de produto; a parte útil é a barra de uptime de 45 dias e a narrativa de incidente fictício em linha do tempo; AGPL, "bootstrapped e lucrativo".
Princípio: barra de 45 dias (um tick por dia, cor binária) é a forma mais compacta de mostrar consistência.
Aplicar: faixa de 52 ou 90 ticks "dias com commit / dias com reels" ao lado do heatmap. Não copiar o resto (cara de landing SaaS).

### 7. rauno.me — https://rauno.me
Verificado: sim
O que é: home de uma coluna: intro de 2 linhas, 5 links (alguns como cards), manifesto de 7 linhas imperativas terminando numa palavra só, e e-mail que copia ao clicar e troca o rótulo para "Copied".
Princípio: microinteração de uma única ação útil (copiar) com confirmação no próprio lugar, sem toast. Texto curto no fim funciona como assinatura.
Aplicar: botão "copiar link" nos links do Cofre com rótulo trocando para "Copiado" por 1,5 s; e uma frase final própria (voz de quem faz) no rodapé.

### 8. devouringdetails.com — https://devouringdetails.com
Verificado: sim
O que é: manual interativo de detalhes de interação do Rauno (23 capítulos, componentes React; protótipos como Line Minimap, Radial Timeline, Time Machine).
Princípio: o detalhe está no comportamento (velocidade, física, ordem de revelação), não no enfeite. Cada protótipo ensina uma regra.
Aplicar: "Line Minimap" e "Radial Timeline" são parentes diretos do seu histograma de horas e dos anéis: valem como estudo de como o cursor lê o dado (hover mostra o valor da hora, vizinhos esmaecem).

### 9. paco.me + cmdk — https://paco.me e https://github.com/pacocoursey/cmdk (redireciona para dip/cmdk)
Verificado: sim (ambos)
O que é: site de 3 projetos + escrita, e interesses declarados (tipografia, motion, performance). cmdk: menu de comando React sem estilo, MIT, ~13,3 mil estrelas; filtra e ordena sozinho, prop `keywords` para sinônimos, `Command.Group`, estiliza por atributos `[cmdk-item][data-selected]`, bom até ~2-3 mil itens.
Princípio: busca como linguagem do site, com sinônimos por item.
Aplicar: a busca da home do Cofre pode ser um cmdk sempre aberto (não modal): digita "ia", "notion", "mouse" e aparecem os vídeos; `keywords` cobre as palavras que você fala nos reels e o que o seguidor digita errado (sem acento). Sem backend para até ~3 mil páginas.

### 10. brittanychiang.com — https://brittanychiang.com
Verificado: sim
O que é: coluna fixa à esquerda (nome, nav, redes), conteúdo rola à direita; link "Skip to content".
Princípio: a coluna fixa só funciona se a nav destaca a seção ativa; acessibilidade de teclado entra desde o começo.
Aplicar: sua coluna esquerda mantém avatar + bio + 3 links (Cofre, Projetos, Números) com indicador da seção ativa; no mobile vira cabeçalho, não rodapé. Incluir "Pular para o conteúdo".

### 11. leerob.com — https://leerob.com
Verificado: sim
O que é: coluna única, só texto: bio de parágrafo, 10 notas, 8 posts com mês/ano. Zero dado vivo.
Princípio: densidade tipográfica sem cartão. Prova de que dá para ter contraste de hierarquia só com peso e cor do texto.
Aplicar: antídoto contra "tudo em cartão": no seu hub, deixe 2 blocos (newsletter, últimos vídeos) sem moldura, só lista.

### 12. baremetrics.com/open-startups — https://baremetrics.com/open-startups (e linear.app/now)
Verificado: sim, ambas
O que é: Baremetrics lista startups com métricas abertas, cada card leva a um painel próprio. Linear "Now": cards grandes no topo, depois changelog datado, depois arquivo só de títulos em lista compacta.
Princípio (Linear): gradiente de densidade, do card grande ao arquivo em texto. (Baremetrics): cada número aberto leva ao painel de origem.
Aplicar: "último reels" em card grande, anteriores em lista compacta de título + data + buscas. Cada número da home linka para /numeros#fonte.

### Não abertas ou sem sucesso (não contar como verificadas)
- levels.io/open: 404.
- bento.me: redireciona para linktr.ee (produto absorvido); não serve como referência viva.
- plausible.io/plausible.io: o painel é carregado por JS, só vi texto de navegação.
- read.cv: não abri.

## Repos e ferramentas
- cmdk (MIT): https://github.com/pacocoursey/cmdk — busca/command palette.
- react-activity-calendar / react-github-calendar (grubersjoe): https://github.com/grubersjoe/react-activity-calendar — heatmap com tema dark por prop `theme`; vi só em resultado de busca, confirme a licença no repo. Dados via API pública da comunidade (github-contributions-api.jogruber.de); para produção, melhor buscar via GraphQL com token no servidor.
- Histograma de horas: não achei widget pronto (busca confirmou). É um SVG de 24 barras, simples de fazer à mão com `contributions` do GraphQL (`commitContributionsByRepository` não dá hora; usar `Events`/commits com `author.date` por repo, convertido para America/Sao_Paulo).

## Padrões que se repetem
- Número grande como manchete + prova logo abaixo (marclou, health, cal.com).
- Dado vivo com selo de fonte e frescor (trustmrr, cal.com).
- Lista com número à direita, em vez de cartão (marclou, levels.io, leerob).
- Densidade decrescente: card grande, depois lista, depois só títulos (linear, levels.io).
- Microinteração de uma ação só, com confirmação no lugar (rauno).

## Lacuna que ninguém ocupa
Nenhum dos sites abertos junta duas vidas no mesmo dado. Todos mostram uma vida (trabalho, ou saúde, ou receita). Ninguém mostra a divisão trabalho x criação por hora do dia, nem um achado em forma de busca ("o que o seguidor procura" ao lado de "quando eu codifico"). Também ninguém tem a busca por palavra-chave como primeira ação da home de um criador: os hubs de criador são listas de links.

## 3 propostas de assinatura
1. **Dia | Noite (a régua de 24 h).** Uma faixa horizontal única, 24 colunas, que atravessa a home. Até 18h a faixa é de uma cor, depois de outra; barras = commits por hora; abaixo, em baixa opacidade, a hora em que cada reels foi postado. Manchete: "49% depois das 18h". Ferramentas: SVG à mão + CSS variables; dado via GraphQL do GitHub. Sem biblioteca.
2. **Busca como a home (cmdk fixo).** Campo no topo do conteúdo, sempre visível, placeholder com a palavra do último reels; resultados com ícone, título do vídeo e data; Enter abre o Cofre. Atalho `/`. Ferramenta: cmdk (MIT) com `keywords` para sinônimos e variação sem acento.
3. **Números com selo de fonte e barra parcial.** Cada número com micro-rótulo "Instagram · atualizado há 3 h", barra do período corrente mais clara (cal.com), tabela estilo trustmrr com variação 30d. Ferramentas: o endpoint que já alimenta o media kit; react-activity-calendar para o heatmap.

## 5 recomendações objetivas para a v4
1. **Tire a ordem do marclou.** Mantenha o princípio (lista + número à direita), mas abra com a busca do Cofre, não com avatar+bio+gráfico. A busca é seu diferencial de função; o resto é decoração.
2. **A assinatura é a régua de 24 h.** Coloque-a no topo do conteúdo (ou colada à bio), em largura total, com o "49% depois das 18h" como única manchete grande. Sem anéis ali; anéis só na aba Números.
3. **Aplique a regra do cal.com a todo dado ao vivo.** Valor + fonte + "atualizado há X" em 11-12 px cinza, e barra/mês parcial mais claro. Isso responde "isso é real?" sem selo decorativo.
4. **Reduza cartões.** No máximo 3 blocos emoldurados (último reels, projetos, números); newsletter e vídeos anteriores em lista sem borda (leerob/levels.io). Borda fina em tudo é o look genérico de dark SaaS.
5. **Uma microinteração por bloco, nada mais.** Copiar link do Cofre com "Copiado" no lugar (rauno); hover no histograma que mostra a hora e esmaece as vizinhas (Line Minimap do Devouring Details); indicador da seção ativa na coluna fixa. Duração 120-180 ms, sem rebote; respeitar `prefers-reduced-motion`.

## Aviso de anti-molde
A direção provisória evita creme, sombra dura e rótulo mono numerado, mas "fundo quase preto + Inter + cartões de borda fina" é o molde de dark SaaS e é praticamente o site do marclou. O que o torna seu é a régua de 24 h e a busca; sem eles vira clone.
