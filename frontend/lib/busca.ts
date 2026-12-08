import type { CofreItem } from './contentModel'

/** Minúscula e sem acento: "Remédio" e "remedio" batem. */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

/**
 * Procura no Cofre pela palavra que a pessoa viu no reels. Palavra-chave exata vem primeiro,
 * depois palavra-chave que começa com o texto, depois título que contém o texto.
 */
export type ItemBusca = Pick<CofreItem, 'slug' | 'title' | 'summary' | 'topic' | 'keyword'>

export function buscarNoCofre<T extends ItemBusca>(itens: T[], texto: string, limite = 3): T[] {
  const q = normalize(texto.trim())
  if (!q) return []
  const nota = (c: T) => {
    const k = normalize(c.keyword ?? '')
    if (k && k === q) return 0
    if (k && k.startsWith(q)) return 1
    if (normalize(c.title).includes(q)) return 2
    if (normalize([c.summary, c.topic ?? ''].join(' ')).includes(q)) return 3
    return 9
  }
  return itens
    .map((c) => ({ c, n: nota(c) }))
    .filter((x) => x.n < 9)
    .sort((a, b) => a.n - b.n)
    .slice(0, limite)
    .map((x) => x.c)
}
