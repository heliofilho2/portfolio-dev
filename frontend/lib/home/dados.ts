import type { CofreItem, Project } from '@/lib/contentModel'
import type { Social } from '@/lib/settingsModel'

// Textos fixos e escolhas de conteúdo da home "Dia e noite". Copy sem travessão.

export const AVATAR = '/home/avatar.jpg'
export const NOME = 'Hélio Filho'

/** Projetos em destaque, nesta ordem, quando existirem e estiverem publicados. */
export const DESTAQUE = ['planilio', 'oslinke', 'cofre'] as const

/** Ícone real de cada projeto. Sem ícone, o cartão mostra a inicial. "cofre" usa o ícone desenhado. */
export const ICONES: Record<string, string> = {
  planilio: '/home/planilio.png',
  oslinke: '/home/oslinke.png',
}

export interface ProjetoHome {
  slug: string
  nome: string
  resumo: string
  href: string
  icone: string | null
  /** Selo com número real (D5). null = sem selo. */
  metrica: string | null
  /** Commits por mês no ano corrente, de data/codigo.json. */
  serie: number[] | null
  totalAno: number | null
}

export function separarProjetos(projetos: Project[]) {
  const visiveis = projetos.filter((p) => p.status !== 'Ideia')
  const destaque = DESTAQUE.map((s) => visiveis.find((p) => p.slug === s)).filter((p): p is Project => !!p)
  for (const p of visiveis) {
    if (destaque.length >= 3) break
    if (p.status === 'No ar' && !destaque.includes(p)) destaque.push(p)
  }
  const outros = visiveis.filter((p) => !destaque.includes(p)).slice(0, 3)
  return { destaque, outros }
}

/** "118,5k" / "150K" / "84k" -> número. Texto que não é contagem ("em breve") vira 0. */
export function lerContagem(txt: string): number {
  const m = txt.trim().toLowerCase().replace(/\s/g, '').match(/^([\d.,]+)(k|mil|m)?$/)
  if (!m) return 0
  const base = Number(m[1].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'))
  const mult = m[2] === 'm' ? 1e6 : m[2] ? 1e3 : 1
  return Math.round(base * mult)
}

/** Soma das redes com contagem, arredondada para "268 mil". null se não houver contagem. */
export function somaSeguidores(socials: Social[]): string | null {
  const total = socials.reduce((s, x) => s + lerContagem(x.count), 0)
  if (total < 1000) return null
  return total >= 1e6 ? `${(total / 1e6).toFixed(1).replace('.', ',')} ${total >= 2e6 ? 'milhões' : 'milhão'}`: `${Math.round(total / 1000)} mil`
}

/** Palavras do Cofre para os chips da busca: as mais recentes com palavra-chave. */
export const palavrasRecentes = (cofre: CofreItem[], n = 5) =>
  cofre
    .map((c) => c.keyword?.trim().toLowerCase())
    .filter((k): k is string => !!k)
    .filter((k, i, a) => a.indexOf(k) === i)
    .slice(0, n)
