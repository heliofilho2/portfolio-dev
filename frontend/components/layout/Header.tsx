import Image from 'next/image'
import Link from 'next/link'
import { AVATAR, NOME } from '@/lib/home/dados'
import { substackUrl } from '@/lib/socials'

const navItems = [
  { href: '/cofre', label: 'Cofre' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/blog', label: 'Blog' },
  { href: '/numeros', label: 'Números' },
  { href: '/sobre', label: 'Sobre' },
]

// Cabeçalho das páginas internas, com a cara da home: avatar e nome à esquerda, links em cinza
// e "Assinar" (Substack) como único botão claro. No celular os links descem para uma faixa que rola.
export default function Header({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-20 bg-bg/85 backdrop-blur-md border-b border-line">
      <div className="wrap py-2.5 flex items-center gap-x-6 gap-y-1 flex-wrap lg:flex-nowrap">
        <Link href="/" className="flex items-center gap-3 min-h-11 font-bold tracking-[-0.02em] text-ink hover:text-ink">
          <Image src={AVATAR} alt="" width={30} height={30} className="w-[30px] h-[30px] rounded-full object-cover" />
          {NOME}
        </Link>
        <nav aria-label="Principal" className="order-last lg:order-none w-full lg:w-auto lg:ml-auto -mx-2 lg:mx-0 overflow-x-auto no-scrollbar">
          <div className="flex items-center w-max">
            {navItems.map((item) => {
              const atual = active === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={atual ? 'page' : undefined}
                  className={`inline-flex items-center min-h-11 px-2.5 text-[14px] whitespace-nowrap hover:text-ink ${atual ? 'text-ink font-medium' : 'text-muted'}`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </nav>
        <a
          href={`${substackUrl}/subscribe`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto lg:ml-0 inline-flex items-center min-h-11 px-3.5 rounded-lg bg-ink text-bg hover:text-bg hover:bg-[#d4d4d8] text-[13.5px] font-bold whitespace-nowrap"
        >
          Assinar
        </a>
      </div>
    </header>
  )
}
