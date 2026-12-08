'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { buscarNoCofre, normalize, type ItemBusca } from '@/lib/busca'
import CofreIcone from './CofreIcone'
import s from './BuscaCofre.module.css'

export default function BuscaCofre({ itens, palavras }: { itens: ItemBusca[]; palavras: string[] }) {
  const router = useRouter()
  const [texto, setTexto] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const cofreRef = useRef<HTMLAnchorElement>(null)
  const id = useId()
  const idInput = `${id}-palavra`
  const idResultado = `${id}-resultado`

  const busca = texto.trim()
  const resultados = buscarNoCofre(itens, texto, 3)
  const atual = normalize(busca)

  const aviso = !busca
    ? ''
    : resultados.length === 0
      ? 'Nenhuma página encontrada'
      : resultados.length === 1
        ? '1 página encontrada'
        : `${resultados.length} páginas encontradas`

  function enviar(e: FormEvent) {
    e.preventDefault()
    if (resultados[0]) router.push(`/cofre/${resultados[0].slug}`)
    else if (busca) cofreRef.current?.focus()
  }

  return (
    <section className={s.secao} aria-labelledby={`${id}-titulo`}>
      <div className={s.topo}>
        <h2 id={`${id}-titulo`} className={s.titulo}>
          Viu um vídeo meu? Digita a palavra.
        </h2>
        <span className={s.nota}>A mesma que você comentaria no reels</span>
      </div>

      <form role="search" className={s.campo} onSubmit={enviar}>
        <label htmlFor={idInput} className={s.soLeitor}>
          Palavra do vídeo
        </label>
        <svg className={s.lupa} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          ref={inputRef}
          id={idInput}
          type="search"
          className={`${s.input} h-mono`}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="ninite, remedio, crafting..."
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          aria-describedby={`${id}-aviso`}
        />
        <button type="submit" className={s.botao}>
          Achar link
        </button>
      </form>

      {palavras.length > 0 && (
        <ul className={s.chips} aria-label="Palavras recentes">
          {palavras.map((p) => (
            <li key={p} className={s.chipItem}>
              <button
                type="button"
                className={`${s.chip} h-mono`}
                data-ativo={atual === normalize(p) || undefined}
                aria-pressed={atual === normalize(p)}
                onClick={() => {
                  setTexto(p)
                  inputRef.current?.focus()
                }}
              >
                {p}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div id={idResultado} aria-live="polite" className={s.resultado}>
        <span id={`${id}-aviso`} className={s.soLeitor}>{aviso}</span>
        {!busca && <p className={s.dica}>Escolhe uma palavra ou digita a do vídeo.</p>}
        {busca && resultados.length > 0 && (
          <ul className={s.lista}>
            {resultados.map((r) => (
              <li key={r.slug}>
                <Link href={`/cofre/${r.slug}`} className={s.linha}>
                  <CofreIcone size={44} radius={11} />
                  <span className={s.textos}>
                    <span className={s.rotulo}>
                      Página do Cofre
                      {r.keyword && (
                        <>
                          {' · palavra '}
                          <span className="h-mono">{r.keyword}</span>
                        </>
                      )}
                    </span>
                    <span className={s.nome}>{r.title}</span>
                  </span>
                  <span className={`h-seta ${s.seta}`} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {busca && resultados.length === 0 && (
          <p className={s.vazio}>
            Não achei essa palavra.{' '}
            <Link ref={cofreRef} href="/cofre" className={s.linkCofre}>
              Ver o Cofre inteiro →
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}
