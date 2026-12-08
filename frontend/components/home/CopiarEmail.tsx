'use client'

import { useEffect, useRef, useState } from 'react'

export default function CopiarEmail({ email, className }: { email: string; className?: string }) {
  const [copiado, setCopiado] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Sem permissão da área de transferência: seleciona num campo temporário.
      const campo = document.createElement('textarea')
      campo.value = email
      campo.setAttribute('readonly', '')
      campo.style.position = 'fixed'
      campo.style.opacity = '0'
      document.body.appendChild(campo)
      campo.select()
      try {
        if (!document.execCommand('copy')) return
      } catch {
        return
      } finally {
        document.body.removeChild(campo)
      }
    }
    setCopiado(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopiado(false), 1600)
  }

  return (
    <button type="button" className={className} onClick={copiar} aria-live="polite">
      {copiado ? 'Copiado' : 'Copiar e-mail'}
    </button>
  )
}
