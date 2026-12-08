// Linha fina de commits por mês, de ponta a ponta do cartão (como a de faturamento do marclou.com).
// Se desenha uma vez ao aparecer (stroke-dashoffset). Decorativa: o número vai em texto ao lado.

const W = 280
const H = 56

export default function Sparkline({ serie, atraso = 0, className }: { serie: number[]; atraso?: number; className?: string }) {
  const max = Math.max(...serie, 1)
  const pts = serie.map((v, k) => [Math.round((k / Math.max(serie.length - 1, 1)) * W), Math.round(H - 3 - (v / max) * (H - 8))])
  const linha = pts.map((p) => p.join(',')).join(' ')
  const area = `0,${H} ${linha} ${W},${H}`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden="true" style={{ display: 'block', width: '100%', height: H }}>
      <polygon points={area} fill="rgba(255,255,255,.05)" />
      <polyline
        points={linha}
        fill="none"
        stroke="#D8D8DC"
        strokeWidth={1.6}
        vectorEffect="non-scaling-stroke"
        style={{ strokeDasharray: 600, animation: `h-traco 1.4s cubic-bezier(.4,0,.2,1) ${atraso}s backwards` }}
      />
    </svg>
  )
}
