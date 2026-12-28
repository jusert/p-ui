import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
const pkg = JSON.parse(await readFile('package.json', 'utf8'))
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'))
assert.equal(pkg.version, lock.version)
assert.equal(pkg.version, lock.packages[''].version)
assert.equal(pkg.repository.url, 'git+https://github.com/jusert/p-ui.git')
assert.match(
  await readFile('CHANGELOG.md', 'utf8'),
  new RegExp(`^## ${pkg.version.replaceAll('.', '\\.')}\\s*$`, 'm'),
)
const tag =
  process.env.RELEASE_TAG ||
  (process.env.GITHUB_REF_TYPE === 'tag' ? process.env.GITHUB_REF_NAME : undefined)
if (tag) assert.equal(tag, `v${pkg.version}`, 'Tag must match package version exactly')
for (const section of ['dependencies', 'devDependencies']) {
  for (const [name, version] of Object.entries(pkg[section] || {}))
    assert.match(version, /^\d+\.\d+\.\d+(?:-[\w.-]+)?$/, `${name} must be exactly pinned`)
}
try {
  const tracked = execFileSync('git', ['ls-files', '-z'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).split('\0')
  assert.ok(
    !tracked.some((path) =>
      /DingTalk JinBuTi\.ttf$|绿色天堂.*\.jpg$|^(node_modules|\.integration|\.npm-cache|dist|playground-dist)\//.test(
        path,
      ),
    ),
    'Restricted files or generated output tracked in Git',
  )
} catch (error) {
  if (error.code !== 128 && error.status !== 128) throw error
}
console.log(`Release metadata verified: ${pkg.name}@${pkg.version}${tag ? ` / ${tag}` : ''}`)
