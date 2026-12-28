import { spawnSync } from 'node:child_process'
// prepack owns the fresh build for raw `npm pack` / `npm publish`.
if (!['pack', 'publish'].includes(process.env.npm_command)) {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build:lib'], {
    stdio: 'inherit',
  })
  process.exit(result.status ?? 1)
}
