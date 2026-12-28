import { readdir, readFile, stat } from 'node:fs/promises'
import assert from 'node:assert/strict'
const { version, exports: entries } = JSON.parse(await readFile('package.json', 'utf8'))
for (const entry of Object.values(entries)) {
  for (const path of typeof entry === 'string' ? [entry] : Object.values(entry)) {
    if (!path.includes('*')) await stat(path)
  }
}
const files = await readdir('dist', { recursive: true })
assert.ok(
  !files.some((file) =>
    /dingtalk|jinbuti|wallpaper|\.jpe?g$|playground|fonts\.local|\.vue$|\.map$/i.test(file),
  ),
  'Package must contain distributable compiled assets only',
)
for (const file of files.filter((file) => /\.(js|cjs|css)$/.test(file))) {
  const content = await readFile(`dist/${file}`, 'utf8')
  assert.ok(!content.includes('/__local-fonts/'), `Private font endpoint in ${file}`)
}
const tokens = JSON.parse(await readFile('dist/theme/tokens.json', 'utf8'))
assert.equal(tokens.version, version)
console.log(`P UI ${version}: exports, license boundaries and package assets verified`)
