import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { DadosColuna } from '@/lib/home/carregar'
import CopiarEmail from './CopiarEmail'
import s from './Coluna.module.css'

const ICONES: Record<string, ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 3v11a4 4 0 1 1-4-4" />
      <path d="M14 3c0 3 2 5 5 5" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  github: (
    <path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-6a4.5 4.5 0 0 0-1.3-3.2 4 4 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.5 11.5 0 0 0-6 0C7 2.3 6 2.6 6 2.6a4 4 0 0 0-.1 3.2A4.5 4.5 0 0 0 4.6 9c0 4.5 3 6 6 6a3 3 0 0 0-1 2.5V21" />
  ),
}

const LINKS = [
  { href: '/cofre', rotulo: 'Cofre' },
  { href: '/projetos', rotulo: 'Projetos' },
  { href: '/blog', rotulo: 'Blog' },
  { href: '/media-kit', rotulo: 'Mídia kit' },
  { href: '/numeros', rotulo: 'Números' },
]

const chave = (nome: string) => nome.trim().toLowerCase().replace(/\s+/g, '')

function Avatar({ dados, className }: { dados: DadosColuna; className: string }) {
  return (
    <Image
      src={dados.avatar}
      alt="Hélio Filho sorrindo"
      width={168}
      height={168}
      className={className}
      priority
      unoptimized={/^https?:/.test(dados.avatar)}
    />
  )
}

function BotaoSubstack({ dados }: { dados: DadosColuna }) {
  return (
    <a
      className={s.substack}
      href={`${dados.newsletterUrl.replace(/\/$/, '')}/subscribe`}
      target="_blank"
      rel="noopener noreferrer"
    >
      Assinar a newsletter no Substack ↗
    </a>
  )
}

function Botoes({ dados }: { dados: DadosColuna }) {
  return (
    <div className={s.botoes}>
      <Link href="/sobre" className={s.botao}>
        Sobre mim
      </Link>
      <CopiarEmail email={dados.email} className={s.botao} />
    </div>
  )
}

function Links() {
  return (
    <nav className={s.links} aria-label="Mais do site">
      {LINKS.map((l, i) => (
        <span key={l.href}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          <Link href={l.href}>{l.rotulo}</Link>
        </span>
      ))}
    </nav>
  )
}

export default function Coluna({ dados }: { dados: DadosColuna }) {
  const redes = dados.socials.filter((r) => r.url)
  return (
    <aside className={s.coluna}>
      <div className={s.topo}>
        <Avatar dados={dados} className={s.avatar} />
        <div className={s.texto}>
          <h1 className={s.nome}>{dados.nome}</h1>
          <p className={s.bio}>
            <span className="h-serif">De dia</span> eu escrevo C# e integro <b>SAP</b>.{' '}
            <span className="h-serif">De noite</span> eu testo ferramenta e guardo as boas no <b>Cofre</b>.
          </p>
        </div>
      </div>
      <p className={s.seguidores}>
        {dados.seguidores && (
          <>
            <b>{dados.seguidores}</b> seguidores somando as redes.{' '}
          </>
        )}
        Toda sexta eu mando os melhores achados por e-mail.
      </p>
      <div className={s.soDesktop}>
        <BotaoSubstack dados={dados} />
      </div>
      {redes.length > 0 && (
        <div className={s.redes}>
          {redes.map((r) => {
            const icone = ICONES[chave(r.name)]
            const contagem = /^\d/.test(r.count.trim()) ? r.count.trim() : null
            return (
              <a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={r.name}
                className={s.rede}
              >
                {icone ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {icone}
                  </svg>
                ) : (
                  <span aria-hidden="true">{r.name}</span>
                )}
                {contagem && <span aria-hidden="true">{contagem}</span>}
              </a>
            )
          })}
        </div>
      )}
      <div className={s.soDesktop}>
        <Botoes dados={dados} />
      </div>
      <div className={s.soDesktop}>
        <Links />
      </div>
    </aside>
  )
}

export function CabecalhoCelular({ dados }: { dados: DadosColuna }) {
  return (
    <header className={s.cabecalho}>
      <Image
        src={dados.avatar}
        alt=""
        width={60}
        height={60}
        className={s.cabAvatar}
        unoptimized={/^https?:/.test(dados.avatar)}
      />
      <span className={s.cabNome}>{dados.nome}</span>
      <a href="#newsletter" className={s.cabBotao}>
        Assinar
      </a>
    </header>
  )
}

export function ColunaRodape({ dados }: { dados: DadosColuna }) {
  return (
    <section className={s.rodape} id="newsletter" aria-label="Newsletter e links">
      <p className={s.rodapeFrase}>Os melhores achados, toda sexta:</p>
      <BotaoSubstack dados={dados} />
      <Botoes dados={dados} />
      <Links />
    </section>
  )
}
