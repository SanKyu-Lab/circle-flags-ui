import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { Command } from 'commander'
import { parseTarGzip } from 'nanotar'
import { checkData, fromData } from 'ssri'

const PACKAGE_DIR = 'packages/react'
const FLAG_CODES = ['cn', 'gb', 'us']
const CDN_BASE = 'https://cdn.jsdelivr.net/npm'
const REGISTRY_BASE = 'https://registry.npmjs.org'
const OUTPUT_PATH = 'website/src/data/cdn-sri.json'

const repoRoot = resolve(import.meta.dirname, '../..')

const readPackageJson = async () =>
  JSON.parse(await readFile(resolve(repoRoot, PACKAGE_DIR, 'package.json'), 'utf8'))

const program = new Command()
  .name('update-cdn-sri')
  .description(
    `Pin the CDN guide to a published ${PACKAGE_DIR} release and refresh its SRI hashes from the npm tarball.`
  )
  .option('--version <version>', `Published version to pin (default: ${PACKAGE_DIR}/package.json)`)

program.parse()
const options = program.opts()

const packageJson = await readPackageJson()
const packageName = packageJson.name
const version = options.version ?? packageJson.version

const fetchOk = async (url, accept) => {
  const res = await fetch(url, { headers: { accept } })
  if (!res.ok) {
    throw new Error(`GET ${url} failed with ${res.status} ${res.statusText}`)
  }
  return res
}

const manifestUrl = `${REGISTRY_BASE}/${packageName.replace('/', '%2f')}/${version}`
const manifest = await (await fetchOk(manifestUrl, 'application/json')).json()
const { tarball, integrity } = manifest.dist

const tarballBytes = new Uint8Array(
  await (await fetchOk(tarball, 'application/octet-stream')).arrayBuffer()
)
checkData(tarballBytes, integrity, { error: true })

const files = new Map(
  (await parseTarGzip(tarballBytes)).map(file => [file.name.replace(/^package\//, ''), file.data])
)

const flags = Object.fromEntries(
  FLAG_CODES.map(code => {
    const path = `dist/flags/${code}.mjs`
    const data = files.get(path)
    if (!data) {
      throw new Error(`${packageName}@${version} tarball has no ${path}`)
    }
    return [
      code,
      {
        url: `${CDN_BASE}/${packageName}@${version}/${path}`,
        integrity: fromData(data, { algorithms: ['sha256'] }).toString(),
      },
    ]
  })
)

const output = { package: packageName, version, flags }
await writeFile(resolve(repoRoot, OUTPUT_PATH), `${JSON.stringify(output, null, 2)}\n`)

process.stdout.write(`Pinned ${OUTPUT_PATH} to ${packageName}@${version}\n`)
for (const [code, { integrity: hash }] of Object.entries(flags)) {
  process.stdout.write(`  ${code}: ${hash}\n`)
}
