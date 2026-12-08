import Link from 'next/link'
import { ehNoite, INICIO_DIA, INICIO_NOITE, milhar, type Codigo } from '@/lib/home/codigo'
import s from './Regua.module.css'

export default function Regua({ codigo }: { codigo: Codigo }) {
  const { horas, pctNoite, total, atualizadoEm } = codigo
  const max = Math.max(1, ...horas)
  const topo = horas.indexOf(Math.max(...horas))
  const pct = (n: number) => `${((n / 24) * 100).toFixed(2)}%`

  return (
    <div data-reveal>
      <Link href="/numeros" className={`h-card ${s.card}`}>
        <p className={s.so}>
          {pctNoite}% dos meus commits saem entre 18h e 7h, depois do expediente. A hora com mais commits é{' '}
          {topo}h, com {horas[topo]}.
        </p>

        <div className={s.topo} aria-hidden="true">
          <div className={s.destaque}>
            <span className={s.pct}>{pctNoite}%</span>
            <span className={s.frase}>
              dos meus commits saem <b>entre 18h e 7h</b>
              <span className={s.extra}>, depois do expediente</span>.
            </span>
          </div>
          <span className={s.todos}>
            Todos os números <span className="h-seta">→</span>
          </span>
        </div>

        <div aria-hidden="true">
          <div className={s.faixas}>
            <span className={s.faixa} style={{ width: pct(INICIO_DIA) }}>
              <span className="h-serif">
                <span className={s.claro}>
                  <span className={s.longo}>de </span>noite
                </span>
              </span>
            </span>
            <span className={`${s.faixa} ${s.sep}`} style={{ width: pct(INICIO_NOITE - INICIO_DIA) }}>
              <span className="h-serif">de dia</span> · C#<span className={s.longo}> e SAP</span>
            </span>
            <span className={`${s.faixa} ${s.sep}`} style={{ flex: 1 }}>
              <span className="h-serif">
                <span className={s.claro}>de noite</span>
              </span>
              <span className={s.longo}> · Cofre e projetos</span>
            </span>
          </div>

          <div className={s.barras}>
            {horas.map((n, h) => (
              <div
                key={h}
                className={`${s.barra} ${ehNoite(h) ? s.noite : s.dia}`}
                title={`${h}h · ${n} commits`}
                style={{ height: `max(3px, calc(var(--alt) * ${(n / max).toFixed(4)}))`, animationDelay: `${(0.2 + h * 0.025).toFixed(3)}s` }}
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
        </div>

        <span className={`h-mono ${s.rodape}`} aria-hidden="true">
          <span className={s.longo}>{milhar(total)} commits nos meus repositórios · atualizado em {atualizadoEm}</span>
          <span className={s.curto}>
            {milhar(total)} commits · {atualizadoEm}
          </span>
        </span>
      </Link>
    </div>
  )
}
