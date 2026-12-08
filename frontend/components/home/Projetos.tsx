import Image from 'next/image'
import Link from 'next/link'
import type { ProjetoHome } from '@/lib/home/dados'
import CofreIcone from './CofreIcone'
import Sparkline from './Sparkline'
import s from './Projetos.module.css'

type Outro = { slug: string; nome: string; resumo: string; href: string }

function Icone({ p }: { p: ProjetoHome }) {
  if (p.slug === 'cofre') return <CofreIcone size={30} radius={8} />
  if (p.icone) return <Image src={p.icone} alt="" width={30} height={30} className={s.icone} />
  return (
    <span className={`${s.icone} ${s.inicial}`} aria-hidden="true">
      {p.nome.trim().charAt(0).toUpperCase()}
    </span>
  )
}

export default function Projetos({
  destaque,
  outros,
  reposPublicos,
  githubUrl,
  ano,
}: {
  // Ano a que a série de commits se refere (vem do codigo.json, não do relógio).
  ano: number
  destaque: ProjetoHome[]
  outros: Outro[]
  reposPublicos: number | null
  githubUrl: string
}) {
  if (destaque.length === 0) return null

  return (
    <section className={s.secao} aria-labelledby="h-projetos-titulo">
      <div className={s.cabeca}>
        <h2 id="h-projetos-titulo" className={s.titulo}>
          Meus projetos
        </h2>
        <span className={`h-mono ${s.nota}`}>
          <span className={s.soDesktop}>{destaque.length} em destaque</span>
          <span className={s.soCelular} aria-hidden="true">
            arraste →
          </span>
        </span>
      </div>

      <div className={s.trilho}>
        {destaque.map((p, i) => {
          const temSerie = !!p.serie && p.serie.some((v) => v > 0)
          return (
            <div key={p.slug} className={s.item} data-reveal>
              <Link href={p.href} className={`h-card ${s.cartao}`}>
                <span className={s.topo}>
                  <Icone p={p} />
                  <span className={s.nome}>{p.nome}</span>
                  {p.metrica ? <span className={`h-mono ${s.selo}`}>{p.metrica}</span> : null}
                </span>
                <span className={`${s.resumo} ${temSerie ? '' : s.semSerie}`}>{p.resumo}</span>
                {temSerie && p.serie ? (
                  <span className={s.grafico}>
                    <Sparkline serie={p.serie} atraso={0.1 + i * 0.08} />
                    {p.totalAno !== null ? (
                      <span className={`h-mono ${s.total}`}>
                        {p.totalAno} commits em {ano}
                      </span>
                    ) : null}
                  </span>
                ) : null}
              </Link>
            </div>
          )
        })}

        <div className={s.item} data-reveal>
          <div className={s.outros}>
            <p className={s.outrosTitulo}>Também no GitHub</p>
            <ul className={s.lista}>
              {outros.map((o) => (
                <li key={o.slug}>
                  <Link href={o.href} className={s.linha}>
                    <span className={`h-mono ${s.outroNome}`}>{o.nome}</span>
                    <span className={s.outroResumo}>{o.resumo}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={`${s.linha} ${s.todos}`}>
                  {reposPublicos !== null ? `Os ${reposPublicos} repositórios` : 'Todos os repositórios'}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
