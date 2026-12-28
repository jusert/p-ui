import { readFile, lstat, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { resolve, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const version = process.argv[2] || JSON.parse(await readFile('package.json', 'utf8')).version
const archiveName = `summit-design-system-${version}.tgz`
const expected = await readFile(`artifacts/${archiveName}`)
const integrity = `sha512-${createHash('sha512').update(expected).digest('base64')}`
const result = []
for (const name of ['toolbox-web', 'robotics-lab']) {
  const root = resolve('..', name)
  const manifest = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
  const lock = JSON.parse(await readFile(resolve(root, 'package-lock.json'), 'utf8'))
  assert.equal(manifest.dependencies['summit-design-system'], `file:vendor/${archiveName}`)
  assert.equal(lock.packages['node_modules/summit-design-system'].integrity, integrity)
  assert.deepEqual(await readFile(resolve(root, 'vendor', archiveName)), expected)
  const require = createRequire(resolve(root, 'package.json'))
  const installed = dirname(require.resolve('summit-design-system/package.json'))
  assert.ok(
    !(await lstat(installed)).isSymbolicLink(),
    'Dependency must be an installed archive, not a source link',
  )
  assert.equal(
    JSON.parse(await readFile(resolve(installed, 'package.json'), 'utf8')).version,
    version,
  )
  for (const exported of [
    'styles.css',
    'fonts.css',
    'theme/summit.css',
    'theme/light.css',
    'tokens.json',
  ])
    await access(require.resolve(`summit-design-system/${exported}`))
  if (name === 'robotics-lab') {
    assert.ok(require('summit-design-system').NumberControl)
    const esm = await import(pathToFileURL(resolve(installed, 'dist/index.js')))
    assert.ok(esm.Button && esm.Dialog && esm.NumberControl)
    const libraryRequire = createRequire(resolve(installed, 'package.json'))
    assert.equal(require.resolve('vue'), libraryRequire.resolve('vue'))
  } else {
    await assert.rejects(access(resolve(root, 'node_modules/vue')))
    const { copySummitAssets } = await import(
      pathToFileURL(resolve(installed, 'dist/tools/copy-assets.mjs'))
    )
    assert.equal(typeof copySummitAssets, 'function')
  }
  result.push({ project: name, version, nativeWithoutVue: name === 'toolbox-web' })
}
console.log(JSON.stringify({ integrity, consumers: result }, null, 2))
