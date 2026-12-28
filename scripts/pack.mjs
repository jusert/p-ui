import { mkdir, mkdtemp, readFile, writeFile, rename, unlink, rmdir } from 'node:fs/promises'
import { resolve, basename } from 'node:path'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const { name, version } = JSON.parse(await readFile('package.json', 'utf8'))
const npm = process.env.npm_execpath
if (!npm) throw new Error('Run through npm run pack:local')
const run = (args) => {
  const result = spawnSync(process.execPath, [npm, ...args], { stdio: 'inherit' })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
run(['run', 'build:lib'])
run(['run', 'test:package'])
const output = resolve('artifacts')
await mkdir(output, { recursive: true })
const temporary = await mkdtemp(resolve(output, '.pack-'))
const packed = spawnSync(
  process.execPath,
  [npm, 'pack', '--ignore-scripts', '--json', '--pack-destination', temporary],
  { encoding: 'utf8' },
)
if (packed.status !== 0) {
  process.stderr.write(packed.stderr)
  process.exit(packed.status ?? 1)
}
const [metadata] = JSON.parse(packed.stdout)
assert.equal(metadata.name, name)
assert.equal(metadata.version, version)
assert.equal(basename(metadata.filename), metadata.filename)
const candidate = resolve(temporary, metadata.filename)
const target = resolve(output, metadata.filename)
const data = await readFile(candidate)
let previous
try {
  previous = await readFile(target)
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
if (previous && !previous.equals(data)) {
  throw new Error(
    `${metadata.filename} already exists with different content. Do not overwrite a released version; bump the version instead. Candidate retained at ${temporary}`,
  )
}
if (previous) await unlink(candidate)
else await rename(candidate, target)
await rmdir(temporary)
const sha256 = createHash('sha256').update(data).digest('hex')
await writeFile(resolve(output, `${metadata.filename}.sha256`), `${sha256}  ${metadata.filename}\n`)
await writeFile(
  resolve(output, 'pack-manifest.json'),
  JSON.stringify({ ...metadata, sha256 }, null, 2) + '\n',
)
console.log(`Verified immutable package: ${target}\nSHA256 ${sha256}`)
