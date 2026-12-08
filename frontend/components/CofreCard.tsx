import Link from 'next/link'
import MediaImg from './MediaImg'
import { initialOf, isNew, toneBg, type CofreItem } from '@/lib/contentModel'

const fold = { background: 'linear-gradient(225deg,#0A0A0B 0 50%,#2A2A2D 50%)', boxShadow: '-1px 1px 2px rgba(0,0,0,.4)' }
const cardBase =
  'relative text-ink hover:text-ink bg-surface border border-line rounded-tr-[4px] transition-[transform,box-shadow] duration-300 hover:-translate-y-1'

const NewBadge = () => <span className="font-mono text-[9.5px] tracking-[0.12em] px-1.5 py-0.5 rounded-full bg-prio-alta text-surface">NOVO</span>

// Bolha com a inicial: usada quando o item não tem cover_url (a maioria dos Repos/Livros/Guias).
function InitialBubble({ c, className }: { c: CofreItem; className: string }) {
  return <span className={`rounded-full ${toneBg[c.tone]} flex items-center justify-center font-serif italic ${className}`}>{initialOf(c.title)}</span>
}

// Card da grade do /cofre.
export default function CofreCard({ item: c }: { item: CofreItem }) {
  const fresh = isNew(c.published_at)

  return (
    <Link href={`/cofre/${c.slug}`} className={`${cardBase} flex flex-col gap-3.5 p-5 rounded-[20px]`}>
      <span className="absolute -top-px -right-px w-6 h-6 rounded-bl-[4px]" style={fold} />
      {c.cover_url ? (
        <div className="relative aspect-video -mx-5 -mt-5 mb-0.5 rounded-t-[19px] overflow-hidden bg-chip">
          <MediaImg src={c.cover_url} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          {c.category === 'Vídeos' && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-10 h-10 rounded-full bg-surface/90 flex items-center justify-center text-base pl-0.5">▶</span>
            </span>
          )}
        </div>
      ) : null}
      <span className="flex justify-between items-center gap-3 pr-5">
        {c.cover_url ? (
          <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-subtle truncate">{c.topic ?? c.category}</span>
        ) : (
          <InitialBubble c={c} className="w-11 h-11 text-[22px]" />
        )}
        <span className="flex gap-1.5 items-center min-w-0">
          {fresh && <NewBadge />}
          {!c.cover_url && <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-subtle truncate">{c.topic ?? c.category}</span>}
        </span>
      </span>
      <span className="flex flex-col gap-1">
        <span className="font-serif text-[24px] leading-[1.08]">{c.title}</span>
        <span className="text-muted text-[14.5px] leading-normal">{c.summary}</span>
      </span>
      <span className="mt-auto text-[13.5px] font-medium text-accent">
        {c.category === 'Vídeos' ? 'Ver página do vídeo →' : 'Abrir →'}
      </span>
    </Link>
  )
}
