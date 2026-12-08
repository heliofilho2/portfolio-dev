import Link from 'next/link'
import { getSiteSettings } from '@/lib/settings'
import { substackUrl } from '@/lib/socials'

const links = [
  { href: '/', label: 'Início' },
  { href: '/cofre', label: 'Cofre' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/blog', label: 'Blog' },
  { href: '/numeros', label: 'Números' },
  { href: '/media-kit', label: 'Mídia kit' },
]

// Rodapé das páginas internas, no tom da home: a newsletter primeiro, depois os links e as redes.
export default async function Footer() {
  const { socials } = await getSiteSettings()
  return (
    <footer className="border-t border-line mt-8">
      <div className="wrap pt-10 pb-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="flex flex-col gap-3 max-w-[420px]">
          <p className="text-[18px] font-bold tracking-[-0.02em] text-ink">
            Toda sexta eu mando os melhores achados por e-mail.
          </p>
          <a
            href={`${substackUrl}/subscribe`}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center min-h-11 px-4 rounded-lg bg-ink text-bg hover:text-bg hover:bg-[#d4d4d8] text-[14px] font-bold"
          >
            Assinar a newsletter no Substack ↗
          </a>
        </div>
        <div className="flex flex-col gap-3 md:items-end text-[13px]">
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex items-center min-h-11 text-muted hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-4 font-mono text-[12px]">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-subtle hover:text-ink">
                {s.name}
              </a>
            ))}
          </div>
          <span className="font-mono text-[12px] text-subtle">© {new Date().getFullYear()} · Hélio Filho</span>
        </div>
      </div>
    </footer>
  )
}
