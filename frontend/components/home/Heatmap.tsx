import { milhar, type Codigo, type DiaGithub } from '@/lib/home/codigo'
import s from './Heatmap.module.css'

const tom = (n: number) => (n === 0 ? s.t0 : n < 5 ? s.t1 : n < 15 ? s.t2 : n < 30 ? s.t3 : s.t4)

function Grade({ dias, className }: { dias: DiaGithub[]; className: string }) {
  if (dias.length === 0) return null
  const vazias = new Date(dias[0].d + 'T12:00:00Z').getUTCDay()
  const semanas = Math.ceil((vazias + dias.length) / 7)
  return (
    <div className={`${s.grade} ${className}`} aria-hidden="true">
      {Array.from({ length: vazias }, (_, i) => (
        <span key={`v${i}`} />
      ))}
      {dias.map((x, k) => {
        const [, m, d] = x.d.split('-')
        return (
          <span
            key={x.d}
            className={`${s.q} ${tom(x.n)}`}
            title={`${x.n} contribuições em ${d}/${m}`}
            style={{ animationDelay: `${((Math.floor((vazias + k) / 7) / semanas) * 0.9).toFixed(2)}s` }}
          />
        )
      })}
    </div>
  )
}

export default function Heatmap({ codigo }: { codigo: Codigo }) {
  const { github } = codigo
  const recorte = github.ultimasSemanas(22)

  return (
    <div data-reveal>
      <section className={s.sec}>
        <div className={s.topo}>
          <h2 className={s.h2}>GitHub</h2>
          <a href={github.url} target="_blank" rel="noopener noreferrer" className={s.link}>
            {github.usuario} ↗
          </a>
        </div>

        <span className={`${s.total} ${s.desk}`}>
          <b className="h-mono">{milhar(github.total)}</b> contribuições no último ano
        </span>
        <span className={`${s.total} ${s.cel}`}>
          <b className="h-mono">{milhar(recorte.total)}</b> contribuições nos últimos 5 meses
        </span>

        <Grade dias={github.dias} className={s.desk} />
        <Grade dias={recorte.dias} className={s.cel} />

        <div className={s.legenda} aria-hidden="true">
          <span>Menos</span>
          <i className={s.t0} />
          <i className={s.t1} />
          <i className={s.t2} />
          <i className={s.t3} />
          <i className={s.t4} />
          <span>Mais</span>
        </div>
      </section>
    </div>
  )
}
