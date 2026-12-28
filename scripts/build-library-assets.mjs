import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
const root = new URL('../', import.meta.url)
const { version } = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))
for (const directory of ['fonts', 'brand', 'licenses']) {
  await cp(new URL(`public/${directory}/`, root), new URL(`dist/${directory}/`, root), {
    recursive: true,
  })
}
await cp(new URL('public/theme/', root), new URL('dist/theme/', root), { recursive: true })
await mkdir(new URL('dist/tools/', root), { recursive: true })
await cp(new URL('scripts/copy-assets.mjs', root), new URL('dist/tools/copy-assets.mjs', root))
await cp(new URL('scripts/copy-assets.d.ts', root), new URL('dist/tools/copy-assets.d.ts', root))
await writeFile(
  new URL('dist/version.json', root),
  JSON.stringify({ name: 'summit-design-system', version }, null, 2) + '\n',
)
console.log(`P UI ${version}: library assets and licenses prepared`)
