#!/usr/bin/env node
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Copy only distributable assets from the installed, versioned package. */
export async function copySummitAssets(destination) {
  const distribution = new URL('../', import.meta.url)
  const target = resolve(destination)
  const manifest = JSON.parse(await readFile(new URL('version.json', distribution), 'utf8'))
  await mkdir(target, { recursive: true })
  for (const directory of ['theme', 'fonts', 'brand', 'licenses']) {
    await cp(new URL(`${directory}/`, distribution), resolve(target, directory), {
      recursive: true,
    })
  }
  await writeFile(resolve(target, 'version.json'), JSON.stringify(manifest, null, 2) + '\n')
  return manifest
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const destination = process.argv[2]
  if (!destination) throw new Error('Usage: summit-assets <destination>')
  const { version } = await copySummitAssets(destination)
  console.log(`Summit ${version} assets → ${resolve(destination)}`)
}
