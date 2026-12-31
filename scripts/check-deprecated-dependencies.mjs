import { readFile } from 'node:fs/promises'

const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url)))
const dependencies = {
  ...manifest.dependencies,
  ...manifest.devDependencies
}

const registry = 'https://registry.npmjs.org/'
const deprecatedDependencies = []
const metadataFailures = []

const declaredVersion = specifier => specifier.match(/\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?/)?.[0]
const isStable = version => /^\d+\.\d+\.\d+$/.test(version)

for (const [name, requested] of Object.entries(dependencies)) {
  let response

  try {
    response = await fetch(`${registry}${encodeURIComponent(name)}`)
  } catch (error) {
    const message = `Could not read npm metadata: ${error.message}`
    metadataFailures.push({ name, message })
    console.warn(`::warning file=package.json,title=Dependency metadata unavailable::${name}: ${message}`)
    continue
  }

  if (!response.ok) {
    const message = `Could not read npm metadata (${response.status})`
    metadataFailures.push({ name, message })
    console.warn(`::warning file=package.json,title=Dependency metadata unavailable::${name}: ${message}`)
    continue
  }

  const metadata = await response.json()
  const latest = metadata['dist-tags']?.latest
  const versionMetadata = metadata.versions?.[declaredVersion(requested)]
  const latestMetadata = metadata.versions?.[latest]
  const deprecated = versionMetadata?.deprecated ?? latestMetadata?.deprecated ?? metadata.deprecated

  if (!deprecated) continue

  const candidate = latest && isStable(latest) ? ` Stable registry candidate: ${latest}.` : ''
  const message = `${name}@${requested} is deprecated: ${deprecated}.${candidate}`

  deprecatedDependencies.push({ name, message })
  console.warn(`::warning file=package.json,title=Deprecated dependency::${message}`)
}

if (deprecatedDependencies.length === 0 && metadataFailures.length === 0) {
  console.log('No deprecated direct dependencies detected.')
  process.exit(0)
}

if (deprecatedDependencies.length > 0) {
  console.log(`Detected ${deprecatedDependencies.length} deprecated direct dependenc${deprecatedDependencies.length === 1 ? 'y' : 'ies'}.`)
  console.log('Review the deprecation message and Renovate PR before choosing an upgrade or replacement.')
}

if (metadataFailures.length > 0) {
  console.log(`Could not verify ${metadataFailures.length} direct dependenc${metadataFailures.length === 1 ? 'y' : 'ies'} because npm metadata was unavailable.`)
}
