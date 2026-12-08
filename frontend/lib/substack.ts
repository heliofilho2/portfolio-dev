import 'server-only'
import { substackUrl } from '@/lib/socials'

// Últimas edições da newsletter, lidas do feed RSS público do Substack. Sem cadastro no /admin:
// publicou no Substack, aparece no site na próxima regeneração (30 min). Qualquer falha (rede,
// prazo, feed estranho) devolve lista vazia e o bloco some da home.

export interface EdicaoNewsletter {
  titulo: string
  resumo: string
  url: string
  data: string // ISO
}

const tag = (item: string, nome: string) => {
  const m = item.match(new RegExp(`<${nome}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${nome}>`))
  return m ? m[1].trim() : ''
}

// O feed manda o texto em CDATA, mas pode trazer entidades simples fora dele.
const limpar = (s: string) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim()

export async function getEdicoesNewsletter(limite = 3): Promise<EdicaoNewsletter[]> {
  try {
    const res = await fetch(`${substackUrl}/feed`, {
      signal: AbortSignal.timeout(8_000),
      next: { revalidate: 1800 },
    })
    if (!res.ok) return []
    const xml = await res.text()
    const itens = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
    return itens
      .map((item) => {
        const quando = new Date(tag(item, 'pubDate'))
        return {
          titulo: limpar(tag(item, 'title')),
          resumo: limpar(tag(item, 'description')),
          url: tag(item, 'link'),
          data: Number.isNaN(quando.getTime()) ? '' : quando.toISOString(),
        }
      })
      // Só link do próprio Substack: o feed é externo, então nada de URL arbitrária na página.
      .filter((e) => e.titulo && e.url.startsWith(`${substackUrl}/p/`))
      .slice(0, limite)
  } catch (e) {
    console.error('[substack] falha ao ler o feed:', e)
    return []
  }
}
