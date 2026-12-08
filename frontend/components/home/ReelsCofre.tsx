import Link from 'next/link'
import MediaImg from '@/components/MediaImg'
import { fmtDate, type CofreItem, type Post } from '@/lib/content'
import type { DadosHome, ReelHome } from '@/lib/home/carregar'
import s from './ReelsCofre.module.css'

function IconeInstagram({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  )
}

/** Blocos 5 e 6: o último reels (cartão) e a lista do Cofre (sem cartão), lado a lado no desktop. */
export default function ReelsCofre({ reel, todosVideos, cofre }: { reel: ReelHome | null; todosVideos: string; cofre: CofreItem[] }) {
  if (!reel && cofre.length === 0) return null
  return (
    <section className={s.linha} aria-label="Último reels e achados do Cofre">
      {reel && (
        <div data-reveal>
          <a href={reel.url} target="_blank" rel="noopener noreferrer" className={`h-card ${s.reel}`}>
            {/* Sem capa (Oslinke fora do ar ou reels sem thumb) o cartão fica só com o texto. */}
            {reel.thumb && (
              <span className={s.capa}>
                <MediaImg src={reel.thumb} alt="" fill sizes="(min-width: 900px) 420px, 100vw" className={s.img} />
                <span className={s.play} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M7 4.5v15l12-7.5z" fill="#0A0A0B" />
                  </svg>
                </span>
              </span>
            )}
            <span className={s.texto}>
              <span className={s.rotulo}>
                <IconeInstagram /> Meu último reels
              </span>
              <span className={s.titulo}>{reel.titulo}</span>
              {(reel.data || reel.views) && (
                <span className={s.meta}>
                  {[reel.data, reel.views && `${reel.views} views`].filter(Boolean).join(' · ')}
                </span>
              )}
            </span>
          </a>
          <a href={todosVideos} target="_blank" rel="noopener noreferrer" className={s.todos}>
            Todos os vídeos <span className="h-seta">↗</span>
          </a>
        </div>
      )}

      {cofre.length > 0 && (
        <div data-reveal className={s.cofre}>
          <div className={s.cab}>
            <h2 className={s.h2}>Do Cofre</h2>
            <Link href="/cofre" className={s.mais}>
              Ver os achados
            </Link>
          </div>
          <ul className={s.lista}>
            {cofre.map((c) => (
              <li key={c.slug}>
                <Link href={`/cofre/${c.slug}`} className={s.item}>
                  <span className={s.itemTexto}>
                    <span className={s.itemTitulo}>{c.title}</span>
                    {c.summary && <span className={s.itemResumo}>{c.summary}</span>}
                  </span>
                  {c.keyword && <span className={`h-mono ${s.palavra}`}>{c.keyword.toLowerCase()}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

/** As 3 últimas edições da newsletter, vindas do feed do Substack. Some se o feed falhar. */
export function Newsletter({ edicoes, url }: { edicoes: DadosHome['newsletter']; url: string }) {
  return (
    <section data-reveal className={s.blog}>
      <div className={s.cab}>
        <h2 className={s.h2}>Da newsletter</h2>
        <a href={`${url}/archive`} target="_blank" rel="noopener noreferrer" className={s.mais}>
          Todas as edições ↗
        </a>
      </div>
      <ul className={s.lista}>
        {edicoes.map((e) => (
          <li key={e.url}>
            <a href={e.url} target="_blank" rel="noopener noreferrer" className={s.item}>
              <span className={s.itemTexto}>
                <span className={s.itemTitulo}>{e.titulo}</span>
                {e.resumo && <span className={s.itemResumo}>{e.resumo}</span>}
              </span>
              {e.data && <span className={`h-mono ${s.palavra}`}>{e.data}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Só aparece quando há post: os 3 últimos, em lista sem cartão. */
export function Blog({ posts }: { posts: Post[] }) {
  return (
    <section data-reveal className={s.blog}>
      <div className={s.cab}>
        <h2 className={s.h2}>Do blog</h2>
        <Link href="/blog" className={s.mais}>
          Todos os posts
        </Link>
      </div>
      <ul className={s.lista}>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className={s.item}>
              <span className={s.itemTexto}>
                <span className={s.itemTitulo}>{p.title}</span>
                {p.summary && <span className={s.itemResumo}>{p.summary}</span>}
              </span>
              <span className={`h-mono ${s.palavra}`}>{fmtDate(p.published_at)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
