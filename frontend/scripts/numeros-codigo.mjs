#!/usr/bin/env node
// Gera data/codigo.json com os números de código da home e da aba Números:
// - a hora de cada commit meu nos repositórios locais (inclui os do trabalho, por isso roda no PC
//   e não no deploy: a API do GitHub só enxerga os públicos);
// - commits por mês de cada projeto da home no ano corrente;
// - o calendário público de contribuições do GitHub e o total de repositórios públicos.
// Só contagens vão para o JSON: nada de nome de repositório do trabalho nem mensagem de commit.
//
// Uso: npm run numeros
//   NUMEROS_PASTAS  pastas que contêm repositórios, separadas por ";" (padrão: a pasta "Repos" onde mora este repo)
//   NUMEROS_EMAILS  e-mails de autor aceitos, separados por "," (padrão: o user.email de cada repo)
//                   o noreply do GitHub do usuário abaixo sempre conta
//   NUMEROS_GITHUB  usuário do GitHub (padrão: heliofilho2)

import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const saida = resolve(aqui, '../data/codigo.json')
const FUSO = 'America/Sao_Paulo'

// Projeto da home -> pastas de repositório que contam para ele.
const PROJETOS = {
  planilio: ['uaigastei'],
  oslinke: ['manochat'],
  cofre: ['portfolio-dev'],
}

const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim()

function pastaRepos() {
  // A pasta .git comum fica na raiz do checkout principal, mesmo rodando de uma worktree.
  const comum = resolve(aqui, git(aqui, ['rev-parse', '--git-common-dir']))
  return dirname(dirname(comum))
}

const pastas = (process.env.NUMEROS_PASTAS?.split(';') ?? [pastaRepos()]).map((p) => p.trim()).filter(Boolean)
const usuario = process.env.NUMEROS_GITHUB ?? 'heliofilho2'
const lerEmail = (cwd) => {
  try {
    return git(cwd, ['config', 'user.email'])
  } catch {
    return ''
  }
}
const emails = new Set(
  (process.env.NUMEROS_EMAILS?.split(',') ?? [lerEmail(aqui)]).map((e) => e.trim().toLowerCase()).filter(Boolean)
)
// O GitHub assina commits feitos pelo site com <id>+usuario@users.noreply.github.com.
const noreply = `${usuario.toLowerCase()}@users.noreply.github.com`
const ehMeu = (email) => {
  const e = email.toLowerCase()
  return emails.has(e) || e === noreply || e.endsWith(`+${noreply}`)
}

const agora = new Date()
const umAnoAtras = new Date(agora.getTime() - 365 * 864e5)
const anoAtual = Number(new Intl.DateTimeFormat('en', { timeZone: FUSO, year: 'numeric' }).format(agora))
// O que vier antes: um ano atrás (régua) ou 1º de janeiro (commits por mês do ano).
const desde = new Date(Math.min(umAnoAtras.getTime(), new Date(anoAtual, 0, 1).getTime()))
const hora = (d) => Number(new Intl.DateTimeFormat('en', { timeZone: FUSO, hour: '2-digit', hourCycle: 'h23' }).format(d))
const anoMes = (d) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en', { timeZone: FUSO, year: 'numeric', month: '2-digit' }).formatToParts(d).map((x) => [x.type, x.value]))
  return { ano: Number(p.year), mes: Number(p.month) - 1 }
}

const repos = pastas.flatMap((raiz) =>
  existsSync(raiz)
    ? readdirSync(raiz, { withFileTypes: true })
        .filter((e) => e.isDirectory() && existsSync(join(raiz, e.name, '.git')))
        .map((e) => ({ nome: e.name, caminho: join(raiz, e.name) }))
    : []
)
// Sem NUMEROS_EMAILS, vale também o e-mail configurado em cada repositório (cada PC e repo
// pode ter um diferente).
if (!process.env.NUMEROS_EMAILS) for (const r of repos) emails.add(lerEmail(r.caminho).toLowerCase())
emails.delete('')

const horas = Array(24).fill(0)
const porMes = Object.fromEntries(Object.keys(PROJETOS).map((k) => [k, Array(12).fill(0)]))
const vistos = new Set()
let total = 0

for (const repo of repos) {
  let log = ''
  try {
    log = git(repo.caminho, ['log', '--all', '--no-merges', `--since=${desde.toISOString()}`, '--format=%H|%ae|%aI'])
  } catch {
    continue
  }
  const projeto = Object.keys(PROJETOS).find((k) => PROJETOS[k].includes(repo.nome))
  for (const linha of log.split('\n').filter(Boolean)) {
    const [hash, email, quando] = linha.split('|')
    if (!ehMeu(email) || vistos.has(hash)) continue
    vistos.add(hash)
    const d = new Date(quando)
    if (d >= umAnoAtras) {
      horas[hora(d)]++
      total++
    }
    const { ano, mes } = anoMes(d)
    if (projeto && ano === anoAtual) porMes[projeto][mes]++
  }
}

const noite = horas.reduce((s, n, h) => (h >= 18 || h < 7 ? s + n : s), 0)

async function calendario() {
  const html = await (await fetch(`https://github.com/users/${usuario}/contributions`)).text()
  const datas = new Map([...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)].map((m) => [m[2], m[1]]))
  const dias = [...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)</g)]
    .map((m) => ({ d: datas.get(m[1]), n: Number((m[2].match(/^(\d+)/) ?? [0, 0])[1]) }))
    .filter((x) => x.d)
    .sort((a, b) => a.d.localeCompare(b.d))
  if (dias.length < 300) throw new Error(`calendário do GitHub veio com ${dias.length} dias`)
  return dias
}

async function reposPublicos() {
  const r = await fetch(`https://api.github.com/users/${usuario}`, { headers: { 'User-Agent': 'numeros-codigo' } })
  return r.ok ? (await r.json()).public_repos ?? null : null
}

const dias = await calendario()
const dados = {
  geradoEm: agora.toISOString(),
  commits: {
    total,
    repositorios: repos.length,
    horas,
    pctNoite: total ? Math.round((noite / total) * 100) : 0,
  },
  porMes: { ano: anoAtual, ...porMes },
  github: {
    usuario,
    total: dias.reduce((s, x) => s + x.n, 0),
    reposPublicos: await reposPublicos(),
    dias,
  },
}

mkdirSync(dirname(saida), { recursive: true })
writeFileSync(saida, JSON.stringify(dados) + '\n')
console.log(
  `codigo.json: ${total} commits em ${repos.length} repositórios (${dados.commits.pctNoite}% entre 18h e 7h), ` +
    `${dados.github.total} contribuições no GitHub, ${dias.length} dias`
)
