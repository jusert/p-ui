import { access, mkdir, mkdtemp, readFile, writeFile, lstat } from 'node:fs/promises'
import { resolve, dirname, extname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { chromium, expect } from '@playwright/test'

const root = fileURLToPath(new URL('../', import.meta.url))
process.chdir(root)
const pkg = JSON.parse(await readFile('package.json', 'utf8'))
const npm = process.env.npm_execpath
if (!npm) throw new Error('Run through npm run test:pack')
function run(args, cwd = root) {
  const result = spawnSync(process.execPath, [npm, ...args], {
    cwd,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
    env: {
      ...process.env,
      npm_config_cache: resolve(root, '.npm-cache'),
      npm_config_registry: 'https://registry.npmjs.org/',
    },
  })
  if (result.status !== 0) {
    process.stderr.write(result.stdout || '')
    process.stderr.write(result.stderr || '')
    throw new Error(`npm ${args.join(' ')} failed with ${result.status}`)
  }
  return result.stdout
}
console.log('Building and packing the actual distributable…')
run(['run', 'pack:local'])
const metadata = JSON.parse(await readFile('artifacts/pack-manifest.json', 'utf8'))
const archive = resolve('artifacts', metadata.filename)
const contents = metadata.files.map((file) => file.path)
assert.ok(contents.includes('dist/index.js') && contents.includes('dist/types/index.d.ts'))
assert.ok(
  !contents.some(
    (path) =>
      /^(src|tests|\.github|\.integration|node_modules|playground-dist)\//.test(path) ||
      /DingTalk.*\.ttf$|\.jpe?g$/.test(path),
  ),
)
await mkdir('.package-smoke', { recursive: true })
const temporary = await mkdtemp(resolve('.package-smoke', `${pkg.version}-`))
const specifier = `file:${archive.replaceAll('\\', '/')}`

const native = resolve(temporary, 'native')
await mkdir(native)
await writeFile(
  resolve(native, 'package.json'),
  JSON.stringify(
    {
      name: 'p-ui-native-fixture',
      private: true,
      type: 'module',
      dependencies: { [pkg.name]: specifier },
    },
    null,
    2,
  ),
)
run(['install', '--ignore-scripts', '--no-audit', '--no-fund'], native)
await assert.rejects(access(resolve(native, 'node_modules/vue')))
const nativeRequire = createRequire(resolve(native, 'package.json'))
const nativePackage = dirname(nativeRequire.resolve(`${pkg.name}/package.json`))
for (const path of [
  'styles.css',
  'fonts.css',
  'theme/summit.css',
  'theme/light.css',
  'tokens.json',
  'shell.css',
])
  await access(nativeRequire.resolve(`${pkg.name}/${path}`))
const { copySummitAssets } = await import(
  pathToFileURL(resolve(nativePackage, 'dist/tools/copy-assets.mjs'))
)
const exported = resolve(native, 'public/summit')
assert.equal((await copySummitAssets(exported)).version, pkg.version)
await access(resolve(exported, 'licenses/JetBrainsMono-OFL.txt'))
const fontCss = await readFile(resolve(exported, 'theme/fonts.css'), 'utf8')
assert.ok(fontCss.includes('../fonts/JetBrainsMono-BoldItalic.ttf'))
assert.ok(!fontCss.includes('/__local-fonts/'))
console.log('Native fixture: CSS/assets work and Vue is absent')

const vueRoot = resolve(temporary, 'vue')
await mkdir(vueRoot)
await writeFile(
  resolve(vueRoot, 'package.json'),
  JSON.stringify(
    {
      name: 'p-ui-vue-fixture',
      private: true,
      type: 'module',
      dependencies: { [pkg.name]: specifier, vue: pkg.devDependencies.vue },
      devDependencies: Object.fromEntries(
        ['vite', '@vitejs/plugin-vue', 'typescript', 'vue-tsc'].map((name) => [
          name,
          pkg.devDependencies[name],
        ]),
      ),
      scripts: { build: 'vue-tsc --noEmit && vite build' },
    },
    null,
    2,
  ),
)
run(['install', '--ignore-scripts', '--no-audit', '--no-fund'], vueRoot)
const require = createRequire(resolve(vueRoot, 'package.json'))
const installed = dirname(require.resolve(`${pkg.name}/package.json`))
assert.ok(!(await lstat(installed)).isSymbolicLink())
assert.equal(
  JSON.parse(await readFile(resolve(installed, 'package.json'), 'utf8')).version,
  pkg.version,
)
const cjs = require(pkg.name)
const esm = await import(pathToFileURL(resolve(installed, 'dist/index.js')))
for (const name of [
  'Button',
  'Input',
  'NumberControl',
  'Select',
  'Slider',
  'Tabs',
  'Dialog',
  'PortfolioLayout',
  'WorkbenchLayout',
])
  assert.ok(cjs[name] && esm[name], `${name} missing from ESM/CJS`)
assert.equal(
  require.resolve('vue'),
  createRequire(resolve(installed, 'package.json')).resolve('vue'),
)
await writeFile(
  resolve(vueRoot, 'tsconfig.json'),
  JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        lib: ['ES2022', 'DOM'],
        strict: true,
        skipLibCheck: false,
        types: ['vite/client'],
        noEmit: true,
      },
      include: ['*.vue', '*.ts'],
    },
    null,
    2,
  ),
)
await writeFile(
  resolve(vueRoot, 'vite.config.mjs'),
  "import vue from '@vitejs/plugin-vue'\nexport default {plugins:[vue()],build:{outDir:'dist'}}\n",
)
await writeFile(
  resolve(vueRoot, 'index.html'),
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="app"></div><script type="module" src="/main.ts"></script></body></html>',
)
await writeFile(
  resolve(vueRoot, 'main.ts'),
  `import { createApp } from 'vue'\nimport '${pkg.name}/theme/summit.css'\nimport '${pkg.name}/fonts.css'\nimport '${pkg.name}/styles.css'\nimport App from './App.vue'\ncreateApp(App).mount('#app')\n`,
)
const component = `<script setup lang="ts">
import { ref } from 'vue'
import { Button, NumberControl, Dialog, Input } from '${pkg.name}'
const angle=ref(45),open=ref(false),name=ref('Packed consumer')
</script>
<template>
<main style="padding:24px"><h1>Summit package fixture</h1>
<Button variant="primary" @click="angle++">Increment angle</Button>
<NumberControl v-model="angle" label="Joint angle" :min="-180" :max="180" unit="deg" />
<Button @click="open=true">Open dialog</Button>
<Dialog v-model="open" title="Packed dialog"><Input v-model="name" label="Workspace name" /></Dialog>
</main>
</template>`
await writeFile(resolve(vueRoot, 'App.vue'), component)
run(['run', 'build'], vueRoot)
console.log('Vue fixture: generated declarations, ESM/CJS and a real Vite consumer build passed')

const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.ttf': 'font/ttf',
  '.svg': 'image/svg+xml',
}
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://127.0.0.1').pathname
    const file = resolve(vueRoot, 'dist', pathname === '/' ? 'index.html' : pathname.slice(1))
    assert.ok(
      file.startsWith(resolve(vueRoot, 'dist') + '/') ||
        file.startsWith(resolve(vueRoot, 'dist') + '\\'),
    )
    response.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream')
    response.end(await readFile(file))
  } catch {
    response.writeHead(404)
    response.end()
  }
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
let browser
try {
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || 'chrome' })
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(`http://127.0.0.1:${server.address().port}`)
  await expect(page.getByRole('heading', { name: 'Summit package fixture' })).toBeVisible()
  await page.getByRole('button', { name: 'Increment angle' }).click()
  await expect(page.getByRole('spinbutton', { name: 'Joint angle', exact: true })).toHaveValue('46')
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
    'rgb(7, 24, 15)',
  )
  await page.getByRole('button', { name: 'Open dialog' }).click()
  await expect(page.getByRole('dialog', { name: 'Packed dialog' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(page.getByRole('button', { name: 'Open dialog' })).toBeFocused()
  assert.deepEqual(errors, [])
} finally {
  if (browser) await browser.close()
  await new Promise((resolve) => server.close(resolve))
}
console.log(`Packed installation tests passed: ${pkg.name}@${pkg.version}`)
