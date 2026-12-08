import 'server-only'
import { getCofreItems, getPosts, getProjects, type CofreItem, type Post } from '@/lib/content'
import { getEdicoesNewsletter, type EdicaoNewsletter } from '@/lib/substack'
import { compactCount, getMediaKitData, getOslinkeData } from '@/lib/oslinke'
import { getSiteSettings, type Social } from '@/lib/settings'
import { substackUrl } from '@/lib/socials'
import type { ItemBusca } from '@/lib/busca'
import { getCodigo, type Codigo } from './codigo'
import { AVATAR, ICONES, NOME, palavrasRecentes, separarProjetos, somaSeguidores, type ProjetoHome } from './dados'

// Tudo que a home "Dia e noite" precisa, numa chamada. Cada bloco recebe só a sua fatia
// (os tipos abaixo são o contrato entre a página e os componentes de components/home).
// Fonte fora do ar nunca derruba a página: o campo vem null ou vazio e o bloco some ou cai no reserva.

export interface DadosColuna {
  nome: string
  avatar: string
  /** "268 mil" ou null */
  seguidores: string | null
  socials: Social[]
  email: string
  newsletterUrl: string
}

export interface ReelHome {
  titulo: string
  url: string
  thumb: string | null
  /** "7 dez" ou null */
  data: string | null
  /** "4,5k" ou null */
  views: string | null
}

export interface DadosHome {
  coluna: DadosColuna
  busca: { itens: ItemBusca[]; palavras: string[] }
  codigo: Codigo
  projetos: { destaque: ProjetoHome[]; outros: { slug: string; nome: string; resumo: string; href: string }[] }
  reel: ReelHome | null
  todosVideos: string
  cofre: CofreItem[]
  posts: Post[]
  newsletter: (Omit<EdicaoNewsletter, 'data'> & { data: string | null })[]
}

const dataCurta = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date(iso)).replace(' de ', ' ').replace('.', '')

// O media kit pode levar até 55 s; na home ele só dá o selo de DMs, então desiste antes.
const comPrazo = <T,>(p: Promise<T>, ms: number, reserva: T): Promise<T> =>
  Promise.race([p, new Promise<T>((ok) => setTimeout(() => ok(reserva), ms))])

export async function carregarHome(): Promise<DadosHome> {
  const [projetos, cofre, posts, site, oslinke, kit, edicoes] = await Promise.all([
    getProjects(),
    getCofreItems(),
    getPosts(),
    getSiteSettings(),
    getOslinkeData(),
    comPrazo(getMediaKitData(), 10_000, null),
    getEdicoesNewsletter(3),
  ])
  const codigo = getCodigo()

  // Instagram ao vivo pelo Oslinke; as outras redes vêm do /admin.
  const socials =
    oslinke.followers !== null
      ? site.socials.map((s) => (s.name.toLowerCase() === 'instagram' ? { ...s, count: compactCount(oslinke.followers!) } : s))
      : site.socials
  const instagram = socials.find((s) => s.name.toLowerCase() === 'instagram')?.url ?? 'https://www.instagram.com/heliofilhou/'

  // D5: só número real no selo.
  const metricas: Record<string, string | null> = {
    oslinke: kit?.oslinke?.dms ? `${compactCount(kit.oslinke.dms)} DMs em 30 dias` : null,
    cofre: cofre.length ? `${cofre.length} páginas` : null,
  }

  const { destaque, outros } = separarProjetos(projetos)
  const projetosHome: ProjetoHome[] = destaque.map((p) => {
    const serie = codigo.porMes(p.slug)
    return {
      slug: p.slug,
      nome: p.name,
      resumo: p.summary,
      href: `/projetos/${p.slug}`,
      icone: ICONES[p.slug] ?? null,
      metrica: metricas[p.slug] ?? null,
      serie,
      totalAno: serie ? serie.reduce((a, b) => a + b, 0) : null,
    }
  })

  const r = oslinke.reels[0]
  const manual = site.reels[0]
  const reel: ReelHome | null = r
    ? {
        titulo: (r.caption ?? '').split('\n')[0].slice(0, 90) || 'Meu último reels',
        url: r.permalink ?? instagram,
        thumb: r.thumbnailUrl,
        data: r.timestamp ? dataCurta(r.timestamp) : null,
        views: r.views !== null ? compactCount(r.views) : null,
      }
    : manual
      ? { titulo: manual.title, url: manual.url || instagram, thumb: manual.image_url || null, data: null, views: manual.views || null }
      : null

  return {
    coluna: {
      nome: NOME,
      avatar: AVATAR,
      seguidores: somaSeguidores(socials),
      socials,
      email: site.contact_email,
      newsletterUrl: substackUrl,
    },
    // Só o que a busca usa vai para o navegador (sem body_md).
    busca: {
      itens: cofre.map(({ slug, title, summary, topic, keyword }) => ({ slug, title, summary, topic, keyword })),
      palavras: palavrasRecentes(cofre),
    },
    codigo,
    projetos: {
      destaque: projetosHome,
      outros: outros.map((p) => ({ slug: p.slug, nome: p.name, resumo: p.summary, href: `/projetos/${p.slug}` })),
    },
    reel,
    todosVideos: instagram,
    cofre: cofre.slice(0, 5),
    posts: posts.slice(0, 3),
    newsletter: edicoes.map((e) => ({ ...e, data: e.data ? dataCurta(e.data) : null })),
  }
}
