// Syncs sibling project folders into src/data/projects.ts.
// Runs automatically via predev/prebuild; run manually with `npm run sync-projects`.
// It only ever APPENDS new entries — existing entries are never modified.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// On Vercel there are no sibling folders to sync, and the card list is curated in git.
if (process.env.VERCEL) process.exit(0)

const PORTFOLIO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ROOT = path.resolve(PORTFOLIO, '..')
const PROJECTS_TS = path.join(PORTFOLIO, 'src', 'data', 'projects.ts')
const SCREENSHOTS = path.join(PORTFOLIO, 'public', 'screenshots')

// Folders that should never become a card. Add future exclusions here.
const EXCLUDED = new Set(['portfolio', 'test-animated-login', 'node_modules'])

const TODO_DESC = 'TODO: describe this project.'

// Only dependencies listed here become tags (order here = tag order on the card).
const TAG_MAP = new Map([
  ['react', 'React'],
  ['typescript', 'TypeScript'],
  ['chart.js', 'Chart.js'],
  ['react-chartjs-2', 'Chart.js'],
  ['tailwindcss', 'Tailwind CSS'],
  ['@tailwindcss/vite', 'Tailwind CSS'],
  ['framer-motion', 'Framer Motion'],
  ['motion', 'Framer Motion'],
  ['canvas-confetti', 'canvas-confetti'],
  ['zustand', 'Zustand'],
  ['react-router', 'React Router'],
  ['react-router-dom', 'React Router'],
  ['@dnd-kit/core', 'dnd-kit'],
  ['date-fns', 'date-fns'],
])

// Deps that are expected tooling — not worth an "unmapped" FYI.
const IGNORED_DEP_PATTERNS = [
  /^vite$/, /^@vitejs\//, /^eslint/, /^@eslint\//, /^oxlint$/, /^@types\//,
  /^react-dom$/, /^globals$/, /^typescript-eslint$/, /^@fontsource/,
]

function discoverProjects() {
  const found = []
  for (const entry of readdirSync(ROOT)) {
    if (entry.startsWith('.') || EXCLUDED.has(entry)) continue
    const dir = path.join(ROOT, entry)
    if (!statSync(dir).isDirectory()) continue
    const pkgPath = path.join(dir, 'package.json')
    if (!existsSync(pkgPath)) continue
    let pkg
    try {
      pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
    } catch {
      console.warn(`⚠ skipping '${entry}': package.json is not valid JSON`)
      continue
    }
    found.push({ slug: entry, pkg })
  }
  return found
}

function humanize(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

function deriveTags(pkg) {
  const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) }
  const tags = new Set()
  const unmapped = []
  for (const [dep, tag] of TAG_MAP) {
    if (dep in deps) tags.add(tag)
  }
  for (const dep of Object.keys(deps)) {
    if (!TAG_MAP.has(dep) && !IGNORED_DEP_PATTERNS.some((p) => p.test(dep))) unmapped.push(dep)
  }
  return { tags: [...tags], unmapped }
}

function renderEntry({ slug, name, tags, screenshotPath }) {
  const tagList = tags.map((t) => `'${t}'`).join(', ')
  return [
    '  {',
    `    slug: '${slug}',`,
    `    name: '${name.replace(/'/g, "\\'")}',`,
    `    description: '${TODO_DESC}',`,
    `    tags: [${tagList}],`,
    `    screenshot: '${screenshotPath}',`,
    '  },',
  ].join('\n') + '\n'
}

function escapeXml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function renderPlaceholderSvg(name) {
  const label = escapeXml(name)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <rect width="1600" height="1000" fill="#0F0F0F"/>
  <rect x="0" y="0" width="1600" height="8" fill="#FB923C"/>
  <rect x="60" y="60" width="1480" height="880" fill="none" stroke="#27272A" stroke-width="2"/>
  <text x="800" y="480" text-anchor="middle" fill="#FAFAFA" font-family="Playfair Display, Georgia, serif" font-size="96" font-weight="600">${label}</text>
  <text x="800" y="570" text-anchor="middle" fill="#A1A1AA" font-family="DM Sans, sans-serif" font-size="34" letter-spacing="6">SCREENSHOT COMING SOON</text>
  <rect x="740" y="630" width="120" height="4" fill="#FB923C"/>
</svg>
`
}

const source = readFileSync(PROJECTS_TS, 'utf8')
const existingSlugs = new Set([...source.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]))

const siblings = discoverProjects()
const newProjects = siblings.filter(({ slug }) => !existingSlugs.has(slug))

let addedCount = 0
if (newProjects.length > 0) {
  const insertAt = source.lastIndexOf('\n]')
  if (insertAt === -1) {
    console.error('✗ could not find the closing ] of the projects array — nothing written')
  } else {
    let newEntriesText = ''
    for (const { slug, pkg } of newProjects) {
      const name = humanize(slug)
      const { tags, unmapped } = deriveTags(pkg)
      const hasPng = existsSync(path.join(SCREENSHOTS, `${slug}.png`))
      const hasSvg = existsSync(path.join(SCREENSHOTS, `${slug}.svg`))
      const screenshotPath = hasPng ? `/screenshots/${slug}.png` : `/screenshots/${slug}.svg`
      if (!hasPng && !hasSvg) {
        writeFileSync(path.join(SCREENSHOTS, `${slug}.svg`), renderPlaceholderSvg(name))
      }
      newEntriesText += renderEntry({ slug, name, tags, screenshotPath })
      const screenshotNote = hasPng ? 'existing png screenshot' : 'placeholder screenshot'
      console.log(`+ added '${slug}' (tags: ${tags.join(', ') || 'none'}) with ${screenshotNote}`)
      if (unmapped.length > 0) {
        console.log(`  ℹ unmapped deps in ${slug}: ${unmapped.join(', ')} — extend TAG_MAP if one should be a tag`)
      }
    }

    const next = source.slice(0, insertAt + 1) + newEntriesText + source.slice(insertAt + 1)
    const slugCount = (text) => [...text.matchAll(/slug:\s*'/g)].length
    const onlyInserted =
      next.startsWith(source.slice(0, insertAt + 1)) &&
      next.endsWith(source.slice(insertAt + 1)) &&
      slugCount(next) === slugCount(source) + newProjects.length
    if (onlyInserted) {
      writeFileSync(PROJECTS_TS, next)
      addedCount = newProjects.length
    } else {
      console.error('✗ sanity check failed (result is not a pure insertion) — nothing written')
    }
  }
}

if (addedCount === 0 && newProjects.length === 0) {
  console.log(`✓ projects.ts is up to date (${existingSlugs.size} projects)`)
}

// Read-only warnings pass over the (possibly updated) file.
const current = readFileSync(PROJECTS_TS, 'utf8')
const siblingSlugs = new Set(siblings.map(({ slug }) => slug))
for (const match of current.matchAll(/\{[^{}]*\}/gs)) {
  const entry = match[0]
  const slug = entry.match(/slug:\s*'([^']+)'/)?.[1]
  if (!slug) continue
  if (entry.includes(TODO_DESC)) {
    console.warn(`⚠ '${slug}' still has a TODO description`)
  }
  const screenshot = entry.match(/screenshot:\s*'([^']+)'/)?.[1]
  if (screenshot) {
    const file = path.join(PORTFOLIO, 'public', ...screenshot.split('/').filter(Boolean))
    if (!existsSync(file)) {
      console.warn(`⚠ '${slug}' references ${screenshot} but the file does not exist`)
    }
    if (screenshot.endsWith('.svg')) {
      const pngExists = existsSync(path.join(SCREENSHOTS, `${slug}.png`))
      console.warn(
        pngExists
          ? `⚠ '${slug}' still uses a placeholder screenshot, but ${slug}.png exists — update the screenshot path in projects.ts`
          : `⚠ '${slug}' still uses a placeholder screenshot (drop public/screenshots/${slug}.png and update the entry)`,
      )
    }
  }
  if (!siblingSlugs.has(slug) && !EXCLUDED.has(slug)) {
    console.warn(`⚠ '${slug}' has a card but no matching folder (deleted or renamed?) — card left untouched`)
  }
}

process.exit(0)
