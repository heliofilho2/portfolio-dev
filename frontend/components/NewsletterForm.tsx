import { substackUrl } from '@/lib/socials'

// Duas formas de assinar:
// - "embed": o widget oficial do Substack (iframe). É o único jeito de inscrever direto na página:
//   o form caseiro antigo postava no endpoint não-oficial e o Substack rejeitava a origem. O iframe
//   vem sempre claro (cross-origin, não dá para re-estilizar), então só a /newsletter usa.
// - "block": cartão escuro com botão para a página de assinatura do Substack, como na home.
interface NewsletterFormProps {
  variant?: 'block' | 'embed'
  ctaLabel?: string
}

export default function NewsletterForm({ variant = 'block', ctaLabel = 'Assinar no Substack' }: NewsletterFormProps) {
  if (variant === 'embed') {
    return (
      <div className="rounded-2xl overflow-hidden border border-line bg-white">
        <iframe
          src={`${substackUrl}/embed`}
          title="Receber a newsletter"
          style={{ border: 'none', background: 'white', width: '100%', height: 320 }}
          scrolling="no"
        />
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
      <div>
        <p className="font-bold tracking-[-0.02em] text-ink text-[17px]">Toda sexta, os melhores achados por e-mail.</p>
        <p className="text-muted text-[14px] mt-1">O bastidor dos vídeos, o material novo do Cofre e os projetos em andamento.</p>
      </div>
      <a
        href={`${substackUrl}/subscribe`}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 self-start sm:self-auto inline-flex items-center min-h-11 px-4 rounded-lg bg-ink text-bg hover:text-bg hover:bg-[#d4d4d8] text-[14px] font-bold whitespace-nowrap"
      >
        {ctaLabel} ↗
      </a>
    </div>
  )
}
