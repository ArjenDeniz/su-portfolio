// Apply space-level settings to the Storyblok space.
//
//   node scripts/storyblok/space-settings.mjs          # dry run, prints diff
//   node scripts/storyblok/space-settings.mjs --apply  # writes
//
// Reads STORYBLOK_TOKEN from .env so nothing secret is hard-coded.
import { readFileSync } from 'node:fs'

const SPACE = '294866556994741'
const MAPI = 'https://mapi.storyblok.com/v1'

// Desired state. Everything this script manages is declared here.
const DESIRED = {
  // Visual Editor location. HTTPS is mandatory -- the editor iframes the site
  // inside https://app.storyblok.com and a http:// origin is blocked as mixed
  // content. Run `npm run dev:https` to serve this locally.
  domain: 'https://localhost:3000/',
  // Field-level i18n per architecture decision D8. English stays the default
  // and untranslated fields fall back to it.
  languages: [{ code: 'de', name: 'Deutsch' }],
}

const env = {}
for (const line of readFileSync(new URL('../../.env', import.meta.url), 'utf8').split('\n')) {
  const m = line.match(/^\s*([^#=]+?)\s*=\s*(.*?)\s*$/)
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
}
const TOKEN = env.STORYBLOK_TOKEN
if (!TOKEN) {
  console.error('STORYBLOK_TOKEN not found in .env')
  process.exit(1)
}

const headers = { Authorization: TOKEN, 'Content-Type': 'application/json' }

const res = await fetch(`${MAPI}/spaces/${SPACE}`, { headers })
if (!res.ok) throw new Error(`GET space -> ${res.status}: ${(await res.text()).slice(0, 300)}`)
const { space } = await res.json()

// Storyblok echoes back fields we never declared (e.g. `ai_translation_code`
// on languages). Compare only the keys DESIRED actually sets, or every dry run
// reports a phantom change.
const project = (desired, actual) => {
  if (Array.isArray(desired)) return (actual ?? []).map((a, i) => project(desired[i] ?? desired[0], a))
  if (desired && typeof desired === 'object') {
    return Object.fromEntries(Object.keys(desired).map(k => [k, project(desired[k], actual?.[k])]))
  }
  return actual
}

console.log(`space: ${space.name} (${space.id})`)
let drift = false
for (const [k, v] of Object.entries(DESIRED)) {
  const current = project(v, space[k])
  const same = JSON.stringify(current) === JSON.stringify(v)
  if (!same) drift = true
  console.log(`  ${k}: ${same ? 'up to date' : 'CHANGE'}`)
  if (!same) console.log(`    before: ${JSON.stringify(space[k])}\n    after:  ${JSON.stringify(v)}`)
}

if (!drift) {
  console.log('\nnothing to do')
  process.exit(0)
}
if (!process.argv.includes('--apply')) {
  console.log('\ndry run -- pass --apply to write')
  process.exit(0)
}

const put = await fetch(`${MAPI}/spaces/${SPACE}`, {
  method: 'PUT',
  headers,
  body: JSON.stringify({ space: DESIRED }),
})
if (!put.ok) throw new Error(`PUT space -> ${put.status}: ${(await put.text()).slice(0, 500)}`)
const updated = (await put.json()).space
console.log('\napplied:')
for (const k of Object.keys(DESIRED)) console.log(`  ${k} = ${JSON.stringify(updated[k])}`)
