import bruto from '@/data/codigo.json'

// Números de código gerados por `npm run numeros` (scripts/numeros-codigo.mjs).
// O JSON vai no commit: a home não chama o GitHub nem o git em tempo de execução.

export interface DiaGithub {
  d: string
  n: number
}

interface CodigoJson {
  geradoEm: string
  commits: { total: number; repositorios: number; horas: number[]; pctNoite: number }
  porMes: { ano: number } & Record<string, number[] | number>
  github: { usuario: string; total: number; reposPublicos: number | null; dias: DiaGithub[] }
}

const dados = bruto as unknown as CodigoJson

/** Faixas da régua: noite (0h a 6h), dia (7h a 17h), noite (18h a 23h). */
export const INICIO_DIA = 7
export const INICIO_NOITE = 18
export const ehNoite = (h: number) => h >= INICIO_NOITE || h < INICIO_DIA

const dataCurta = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date(iso)).replace(' de ', ' ').replace('.', '')

export function getCodigo() {
  const { commits, github, porMes, geradoEm } = dados
  return {
    total: commits.total,
    horas: commits.horas,
    pctNoite: commits.pctNoite,
    /** "7 dez" */
    atualizadoEm: dataCurta(geradoEm),
    geradoEm,
    ano: porMes.ano,
    porMes: (slug: string): number[] | null => {
      const s = porMes[slug]
      return Array.isArray(s) ? s : null
    },
    github: {
      usuario: github.usuario,
      url: `https://github.com/${github.usuario}`,
      total: github.total,
      reposPublicos: github.reposPublicos,
      dias: github.dias,
      /** Últimas n semanas completas, começando num domingo, e a soma delas. */
      ultimasSemanas(n: number) {
        const dias = github.dias
        let inicio = Math.max(0, dias.length - n * 7)
        while (inicio < dias.length && new Date(dias[inicio].d + 'T12:00:00Z').getUTCDay() !== 0) inicio++
        const recorte = dias.slice(inicio)
        return { dias: recorte, total: recorte.reduce((s, x) => s + x.n, 0) }
      },
    },
  }
}

export type Codigo = ReturnType<typeof getCodigo>

/** "1714" -> "1.714" */
export const milhar = (n: number) => new Intl.NumberFormat('pt-BR').format(n)
