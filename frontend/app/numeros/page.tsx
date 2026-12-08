import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageReveal from '@/components/PageReveal'
import Heatmap from '@/components/home/Heatmap'
import MediaImg from '@/components/MediaImg'
import { getCodigo, ehNoite, milhar } from '@/lib/home/codigo'
import { AVATAR, lerContagem } from '@/lib/home/dados'
import { compactCount, getMediaKitData, getOslinkeData } from '@/lib/oslinke'
import { getSiteSettings } from '@/lib/settings'
import { substackUrl } from '@/lib/socials'
import '@/components/home/home.css'
import s from './numeros.module.css'

// A aba Números: a /health do Marc Lou, com as redes, o Oslinke e o código.
// Bloco sem dado some; todo número diz de onde veio e quando.

export const metadata: Metadata = {
  title: 'Números · Hélio Filho',
  description: 'Os números de quem programa de dia e posta de noite: redes, alcance, o funil do Oslinke e os commits.',
  alternates: { canonical: '/numeros' },
}
export const revalidate = 1800

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const CORES_PROJETO: Record<string, string> = { planilio: '#F2F2F2', oslinke: '#9A9AA0', cofre: '#55555B' }
const NOMES_PROJETO: Record<string, string> = { planilio: 'Planilio', oslinke: 'Oslinke', cofre: 'Cofre e site' }

// "YYYY-MM-DD" sem hora é meia-noite UTC: formatar em UTC para não voltar um dia em São Paulo.
const dataCurta = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: iso.length === 10 ? 'UTC' : 'America/Sao_Paulo' })
    .format(new Date(iso))
    .replace(' de ', ' ')
    .replace('.', '')

function Anel({ pct, valor, rotulo, cor }: { pct: number; valor: string; rotulo: string; cor: string }) {
  const c = 2 * Math.PI * 30
  return (
    <div className={s.anel}>
      <div className={s.anelCirculo}>
        <svg viewBox="0 0 72 72" aria-hidden="true">
          <circle cx="36" cy="36" r="30" fill="none" stroke="#232326" strokeWidth="6" />
          <circle
            cx="36"
            cy="36"
            r="30"
            fill="none"
            stroke={cor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c.toFixed(1)}
            strokeDashoffset={(c * (1 - Math.min(pct, 100) / 100)).toFixed(1)}
            className={s.anelTraco}
            style={{ ['--d' as string]: c.toFixed(1) }}
          />
        </svg>
        <span className={`h-mono ${s.anelValor}`}>{valor}</span>
      </div>
      <span className={s.anelRotulo}>{rotulo}</span>
    </div>
  )
}

function Fonte({ children }: { children: React.ReactNode }) {
  return <span className={`h-mono ${s.fonte}`}>{children}</span>
}

export default async function Numeros() {
  const [kit, oslinke, site] = await Promise.all([getMediaKitData(), getOslinkeData(), getSiteSettings()])
  const codigo = getCodigo()
  const g = codigo.github

  const diasComCommit = g.dias.length ? Math.round((g.dias.filter((d) => d.n > 0).length / g.dias.length) * 100) : 0
  const funil = kit?.oslinke ?? null
  const taxaClique = funil && funil.dms > 0 ? Math.round((funil.clicks / funil.dms) * 100) : null
  const kitEm = kit?.updatedAt ? dataCurta(kit.updatedAt) : null

  const seguidoresIg = kit?.followers ?? oslinke.followers
  const tiktok = site.socials.find((x) => x.name.toLowerCase() === 'tiktok')
  const redes = [
    seguidoresIg !== null && { nome: 'Instagram', valor: compactCount(seguidoresIg), rotulo: 'seguidores', fonte: 'API do Instagram' },
    tiktok && lerContagem(tiktok.count) > 0 && { nome: 'TikTok', valor: tiktok.count, rotulo: 'seguidores', fonte: 'atualizado à mão' },
    g.reposPublicos !== null && { nome: 'GitHub', valor: String(g.reposPublicos), rotulo: 'repositórios públicos', fonte: 'API do GitHub' },
    kit?.last30?.views && { nome: 'Visualizações', valor: compactCount(kit.last30.views), rotulo: 'nos últimos 30 dias', fonte: 'API do Instagram' },
  ].filter(Boolean) as { nome: string; valor: string; rotulo: string; fonte: string }[]

  const alcance = (kit?.dailyReach ?? []).slice(-30)
  const alcMax = Math.max(...alcance.map((a) => a.value), 1)

  const horasMax = Math.max(...codigo.horas, 1)
  const horaPico = codigo.horas.indexOf(Math.max(...codigo.horas))

  const projetos = ['planilio', 'oslinke', 'cofre'].map((slug) => ({ slug, serie: codigo.porMes(slug) ?? Array(12).fill(0) }))
  const porMesTotal = MESES.map((_, m) => projetos.reduce((t, p) => t + p.serie[m], 0))
  const mesMax = Math.max(...porMesTotal, 1)
  const totalAnoProjetos = porMesTotal.reduce((a, b) => a + b, 0)

  return (
    <div data-home>
      <PageReveal />
      <header className={s.topo}>
        <Link href="/" className={s.marca}>
          <Image src={AVATAR} alt="" width={32} height={32} className={s.avatar} />
          <span>Hélio Filho</span>
        </Link>
        <nav className={s.nav} aria-label="Principal">
          <Link href="/cofre">Cofre</Link>
          <Link href="/projetos">Projetos</Link>
          <Link href="/numeros" aria-current="page" className={s.atual}>
            Números
          </Link>
          <a href={`${substackUrl}/subscribe`} target="_blank" rel="noopener noreferrer" className={s.assinar}>
            Assinar
          </a>
        </nav>
      </header>

      <main className={s.main}>
        <section data-reveal className={s.hero}>
          <div className={s.heroTexto}>
            <h1 className={s.h1}>
              Os números de quem programa <span className="h-serif">de dia</span> e posta <span className="h-serif">de noite</span>.
            </h1>
            <p className={s.lead}>O que o Instagram, o Oslinke e o GitHub dizem sobre mim. Cada número mostra de onde veio e quando.</p>
          </div>
          <div className={`h-card ${s.aneis}`}>
            <Anel pct={codigo.pctNoite} valor={`${codigo.pctNoite}%`} rotulo="dos commits entre 18h e 7h" cor="#F2F2F2" />
            <Anel pct={diasComCommit} valor={`${diasComCommit}%`} rotulo="dos dias do ano com contribuição" cor="#9A9AA0" />
            {taxaClique !== null && <Anel pct={taxaClique} valor={`${taxaClique}%`} rotulo="cliques nos links para cada DM enviada" cor="#5A5A60" />}
          </div>
        </section>

        {(redes.length > 0 || alcance.length > 0 || funil || (kit?.reels?.top.length ?? 0) > 0) && <h2 className={s.h2}>Redes</h2>}

        {redes.length > 0 && (
          <section className={s.redes}>
            {redes.map((r) => (
              <div key={r.nome} data-reveal className={`h-card ${s.rede}`}>
                <span className={s.redeNome}>{r.nome}</span>
                <span className={`h-mono ${s.redeValor}`}>{r.valor}</span>
                <span className={s.redeRotulo}>{r.rotulo}</span>
                <Fonte>{r.fonte}</Fonte>
              </div>
            ))}
          </section>
        )}

        {alcance.length > 0 && (
          <section data-reveal className={`h-card ${s.bloco}`}>
            <div className={s.blocoCab}>
              <span className={s.blocoTitulo}>Alcance por dia no Instagram, últimos {alcance.length} dias</span>
              {kitEm && <Fonte>API do Instagram · {kitEm}</Fonte>}
            </div>
            <div className={s.barras} style={{ height: 160 }} aria-hidden="true">
              {alcance.map((a, k) => (
                <div
                  key={a.date}
                  title={`${dataCurta(a.date)}: ${milhar(a.value)} contas`}
                  className={s.barra}
                  style={{ height: Math.max(2, Math.round((a.value / alcMax) * 156)), background: k === alcance.length - 1 ? '#F2F2F2' : '#5A5A60', animationDelay: `${k * 0.02}s` }}
                />
              ))}
            </div>
            <div className={`h-mono ${s.eixo}`}>
              <span>{dataCurta(alcance[0].date)}</span>
              <span>{dataCurta(alcance[alcance.length - 1].date)}</span>
            </div>
            <p className="sr-only">
              Alcance diário entre {milhar(Math.min(...alcance.map((a) => a.value)))} e {milhar(alcMax)} contas.
            </p>
          </section>
        )}

        {(funil || (kit?.reels?.top.length ?? 0) > 0) && (
          <section className={s.dupla}>
            {funil && (
              <div data-reveal className={`h-card ${s.bloco}`}>
                <div className={s.blocoCab}>
                  <span className={s.blocoTitulo}>Oslinke nos últimos 30 dias</span>
                  {kitEm && <Fonte>Oslinke · {kitEm}</Fonte>}
                </div>
                <p className={s.frase}>Comentou a palavra, recebeu o link.</p>
                {[
                  { r: 'Comentaram a palavra', v: funil.comments, cor: '#F2F2F2' },
                  { r: 'Receberam o link na DM', v: funil.dms, cor: '#B4B4BA' },
                  { r: 'Cliques nos links', v: funil.clicks, cor: '#6E6E74' },
                ].map((f, k) => (
                  <div key={f.r} className={s.funil}>
                    <div className={s.funilLinha}>
                      <span>{f.r}</span>
                      <span className="h-mono">{milhar(f.v)}</span>
                    </div>
                    <div className={s.trilho}>
                      <div
                        className={s.preenche}
                        style={{ width: `${funil.comments ? Math.max(2, Math.round((f.v / funil.comments) * 100)) : 0}%`, background: f.cor, animationDelay: `${0.1 + k * 0.1}s` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {kit?.reels && kit.reels.top.length > 0 && (
              <div data-reveal className={`h-card ${s.bloco}`}>
                <div className={s.blocoCab}>
                  <span className={s.blocoTitulo}>Reels que mais rodaram</span>
                  {kitEm && <Fonte>API do Instagram · {kitEm}</Fonte>}
                </div>
                <ol className={s.top}>
                  {kit.reels.top.slice(0, 4).map((t) => (
                    <li key={t.id}>
                      <a href={t.permalink ?? '#'} target="_blank" rel="noopener noreferrer" className={s.topItem}>
                        {t.thumbnailUrl ? <MediaImg src={t.thumbnailUrl} alt="" width={44} height={56} className={s.topImg} /> : <span className={s.topImg} />}
                        <span className={s.topTitulo}>{t.title}</span>
                        <span className={`h-mono ${s.topViews}`}>{compactCount(t.views)}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        )}

        <h2 className={s.h2}>Código</h2>

        <section data-reveal className={`h-card ${s.bloco}`}>
          <Heatmap codigo={codigo} />
        </section>

        <section className={s.dupla}>
          <div data-reveal className={`h-card ${s.bloco}`}>
            <div className={s.blocoCab}>
              <span className={s.blocoTitulo}>Que horas saem meus commits</span>
              <Fonte>git log · {codigo.atualizadoEm}</Fonte>
            </div>
            <p className={s.frase}>
              {milhar(codigo.total)} commits. {codigo.pctNoite}% entre 18h e 7h.
            </p>
            <div className={s.barras} style={{ height: 150 }} aria-hidden="true">
              {codigo.horas.map((n, h) => (
                <div
                  key={h}
                  title={`${h}h: ${n} commits`}
                  className={s.barra}
                  style={{ height: Math.max(2, Math.round((n / horasMax) * 146)), background: ehNoite(h) ? '#F2F2F2' : '#6A6A70', animationDelay: `${h * 0.025}s` }}
                />
              ))}
            </div>
            <div className={`h-mono ${s.eixo}`}>
              <span>0h</span>
              <span>6h</span>
              <span>12h</span>
              <span>18h</span>
              <span>23h</span>
            </div>
            <p className="sr-only">A hora com mais commits é {horaPico}h.</p>
          </div>

          {totalAnoProjetos > 0 && (
            <div data-reveal className={`h-card ${s.bloco}`}>
              <div className={s.blocoCab}>
                <span className={s.blocoTitulo}>Commits por mês em {codigo.ano}, por projeto</span>
                <Fonte>git log · {codigo.atualizadoEm}</Fonte>
              </div>
              <div className={s.meses} aria-hidden="true">
                {MESES.map((m, k) => (
                  <div key={m} className={s.mes} title={`${m}: ${porMesTotal[k]} commits`}>
                    {projetos.map((p) => (
                      <div
                        key={p.slug}
                        className={s.barra}
                        style={{ height: Math.round((p.serie[k] / mesMax) * 176), background: CORES_PROJETO[p.slug], animationDelay: `${k * 0.05}s` }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className={`h-mono ${s.eixoMeses}`} aria-hidden="true">
                {MESES.map((m, k) => (
                  <span key={m}>{k % 3 === 0 ? m : ''}</span>
                ))}
              </div>
              <div className={s.legenda}>
                {projetos.map((p) => (
                  <span key={p.slug}>
                    <i style={{ background: CORES_PROJETO[p.slug] }} />
                    {NOMES_PROJETO[p.slug]} <span className="h-mono">{p.serie.reduce((a, b) => a + b, 0)}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
