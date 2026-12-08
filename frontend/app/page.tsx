import type { Metadata } from 'next'
import PageReveal from '@/components/PageReveal'
import Coluna, { CabecalhoCelular, ColunaRodape } from '@/components/home/Coluna'
import BuscaCofre from '@/components/home/BuscaCofre'
import Regua from '@/components/home/Regua'
import Projetos from '@/components/home/Projetos'
import ReelsCofre, { Blog, Newsletter } from '@/components/home/ReelsCofre'
import Heatmap from '@/components/home/Heatmap'
import { carregarHome } from '@/lib/home/carregar'
import '@/components/home/home.css'
import s from './page.module.css'

// Home "Dia e noite": coluna fixa com quem sou eu à esquerda e os blocos à direita.
// Tema escuro só aqui e em /numeros (tokens em [data-home], ver components/home/home.css).
const descricao =
  'Programo de dia e posto de noite. Projetos, o Cofre de materiais gratuitos e os números do código e das redes.'

export const metadata: Metadata = {
  title: 'Hélio Filho · programa de dia, posta de noite',
  description: descricao,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Hélio Filho · programa de dia, posta de noite',
    description: descricao,
    url: 'https://heliofilho.dev',
    locale: 'pt_BR',
    type: 'website',
    images: ['/helio.jpg'],
  },
}

export const revalidate = 1800

export default async function Home() {
  const d = await carregarHome()
  return (
    <div data-home>
      <PageReveal />
      <CabecalhoCelular dados={d.coluna} />
      <div className={s.wrap}>
        <Coluna dados={d.coluna} />
        <main className={s.main}>
          <BuscaCofre itens={d.busca.itens} palavras={d.busca.palavras} />
          <Regua codigo={d.codigo} />
          <Projetos destaque={d.projetos.destaque} outros={d.projetos.outros} reposPublicos={d.codigo.github.reposPublicos} githubUrl={d.codigo.github.url} ano={d.codigo.ano} />
          <ReelsCofre reel={d.reel} todosVideos={d.todosVideos} cofre={d.cofre} />
          {d.newsletter.length > 0 && <Newsletter edicoes={d.newsletter} url={d.coluna.newsletterUrl} />}
          {d.posts.length > 0 && <Blog posts={d.posts} />}
          <Heatmap codigo={d.codigo} />
          <ColunaRodape dados={d.coluna} />
        </main>
      </div>
    </div>
  )
}
