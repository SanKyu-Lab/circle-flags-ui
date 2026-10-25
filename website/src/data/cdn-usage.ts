import { FlagUtils } from '@sankyu/react-circle-flags'
import cdnSri from './cdn-sri.json'

const REACT_VERSION = '19.2.7'

const { package: packageName, version, flags } = cdnSri

export const pinnedVersion = version

const esmShImport = (codes: readonly string[]) => {
  const names = codes.map(code => FlagUtils.getComponentName(code))
  const specifier = `https://esm.sh/${packageName}@${version}?exports=${names.join(',')}`
  if (names.length === 1) return `import { ${names[0]} } from '${specifier}'`
  return `import {\n${names.map(name => `  ${name},`).join('\n')}\n} from '${specifier}'`
}

const indent = (text: string, spaces: number) =>
  text
    .split('\n')
    .map(line => `${' '.repeat(spaces)}${line}`)
    .join('\n')

export const quickStartHtml = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <script type="importmap">
      {
        "imports": {
          "react": "https://esm.sh/react@${REACT_VERSION}",
          "react-dom/client": "https://esm.sh/react-dom@${REACT_VERSION}/client"
        }
      }
    </script>
  </head>
  <body>
    <div id="root"></div>

    <script type="module">
      import { createElement } from 'react'
      import { createRoot } from 'react-dom/client'
      ${esmShImport(['us'])}

      function App() {
        return createElement(FlagUs, { width: 64, height: 64, title: 'US' })
      }

      createRoot(document.getElementById('root')).render(createElement(App))
    </script>
  </body>
</html>`

export const namedImportsJs = esmShImport(['cn', 'us'])

export const runtimeCodesJs = `${esmShImport(['cn', 'gb', 'us'])}
import { createElement } from 'https://esm.sh/react@${REACT_VERSION}'

const FLAGS = { cn: FlagCn, gb: FlagGb, us: FlagUs }

export function CountryFlag({ code }) {
  const normalized = String(code).trim().toLowerCase()
  const Flag = FLAGS[normalized]
  return Flag
    ? createElement(Flag, { width: 36, height: 36 })
    : createElement('span', null, String(code).toUpperCase())
}`

export const versionPinningDiff = `- import { FlagUs } from 'https://esm.sh/${packageName}?exports=FlagUs'
+ ${esmShImport(['us'])}`

const flagEntries = Object.entries(flags).map(([code, flag]) => ({
  code,
  name: FlagUtils.getComponentName(code),
  specifier: `${packageName}/flags/${code}`,
  ...flag,
}))

const sriImportMap = {
  imports: {
    react: `https://esm.sh/react@${REACT_VERSION}`,
    'react/jsx-runtime': `https://esm.sh/react@${REACT_VERSION}/jsx-runtime`,
    'react-dom/client': `https://esm.sh/react-dom@${REACT_VERSION}/client`,
    ...Object.fromEntries(flagEntries.map(flag => [flag.specifier, flag.url])),
  },
  integrity: Object.fromEntries(flagEntries.map(flag => [flag.url, flag.integrity])),
}

export const sriHtml = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <script type="importmap">
${indent(JSON.stringify(sriImportMap, null, 2), 6)}
    </script>
  </head>
  <body>
    <div id="root"></div>

    <script type="module">
      import { createElement } from 'react'
      import { createRoot } from 'react-dom/client'
${flagEntries.map(flag => `      import { ${flag.name} } from '${flag.specifier}'`).join('\n')}

      createRoot(document.getElementById('root')).render(
        createElement(
          'div',
          null,
${flagEntries.map(flag => `          createElement(${flag.name}, { width: 64, height: 64 })`).join(',\n')}
        )
      )
    </script>
  </body>
</html>`
