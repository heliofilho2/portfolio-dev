// Ícone do Cofre: o cofre desenhado, branco sobre o fundo escuro.
export default function CofreIcone({ size = 30, radius = 8 }: { size?: number; radius?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" style={{ flex: 'none', borderRadius: radius }}>
      <rect width="40" height="40" rx="10" fill="#F2F2F2" />
      <rect x="9" y="10" width="22" height="20" rx="3" fill="none" stroke="#0B0B0C" strokeWidth="2.4" />
      <circle cx="20" cy="20" r="4.5" fill="none" stroke="#0B0B0C" strokeWidth="2.4" />
      <path d="M20 15.5v-1.5M24.5 20h1.5M20 24.5v1.5M15.5 20H14" stroke="#0B0B0C" strokeWidth="2" />
    </svg>
  )
}
