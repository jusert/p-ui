import { readFile, writeFile, mkdir } from 'node:fs/promises'
const root = new URL('../', import.meta.url)
const output = new URL('public/theme/', root)
await mkdir(output, { recursive: true })
const { version } = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))
await mkdir(new URL('src/generated/', root), { recursive: true })
await writeFile(
  new URL('src/generated/version.ts', root),
  `// Generated from package.json.\nexport const version = ${JSON.stringify(version)} as const\n`,
)
for (const name of ['tokens.css', 'light.css', 'fonts.css', 'primitives.css', 'shell.css']) {
  let css = await readFile(new URL(`src/theme/${name}`, root), 'utf8')
  if (name === 'fonts.css') css = css.replace("url('/fonts/", "url('../fonts/")
  await writeFile(new URL(name, output), css)
}
const source = await readFile(new URL('src/theme/tokens.css', root), 'utf8')
const tokens = Object.fromEntries(
  [...source.matchAll(/(--s-[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
)
await writeFile(
  new URL('tokens.json', output),
  JSON.stringify({ name: 'Summit', version, theme: 'forest', tokens }, null, 2) + '\n',
)
console.log(
  `Exported ${Object.keys(tokens).length} Summit tokens and standalone CSS to public/theme`,
)
