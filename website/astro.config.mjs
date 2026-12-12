// @ts-check
import { defineConfig, fontProviders } from 'astro/config'
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { siteConfig } from './src/config/siteConfig'
import starlightLlmsTxt from 'starlight-llms-txt'
import starlightTypeDoc from 'starlight-typedoc'
import starlightLinksValidator from 'starlight-links-validator'

const require = createRequire(import.meta.url)
// starlight-links-validator is incompatible with Astro 7's markdown processor
// (https://github.com/HiDeoo/starlight-links-validator/issues/165). Skip it until
// upstream ships an Astro 7-compatible release, then remove this gate.
const astroMajorVersion = Number.parseInt(require('astro/package.json').version, 10)
const supportsLinkValidator = astroMajorVersion < 7

const isAstroCheck = process.argv.includes('check')
const isCI = process.env.CI === 'true' || process.env.GITHUB_ACTIONS === 'true'

const isTypeDocEnabled = process.env.RUN_TYPEDOC === 'true'
const shouldRunTypeDoc = isCI && isTypeDocEnabled && process.env.SKIP_TYPEDOC !== 'true'

const reactPkgEntry = fileURLToPath(new URL('../packages/react/src/index.tsx', import.meta.url))
const reactPkgSrcDir = fileURLToPath(new URL('../packages/react/src/', import.meta.url))
const reactPkgDistFlagsDir = fileURLToPath(
  new URL('../packages/react/dist/flags/', import.meta.url)
)
const corePkgEntry = fileURLToPath(new URL('../packages/core/src/index.ts', import.meta.url))
const corePkgSrcDir = fileURLToPath(new URL('../packages/core/src/', import.meta.url))

const starlightPlugins = [
  ...(!isAstroCheck && supportsLinkValidator
    ? [
        starlightLinksValidator({
          errorOnFallbackPages: false,
          errorOnRelativeLinks: false,
        }),
      ]
    : []),
  ...(isAstroCheck || !shouldRunTypeDoc
    ? []
    : [
        starlightTypeDoc({
          entryPoints: ['../packages/react/src/docs.ts'],
          tsconfig: '../packages/react/tsconfig.json',
          output: 'reference/api',
          // @ts-ignore
          publicPath: '/docs',
          sidebar: { label: 'React API Reference', collapsed: false },
          typeDoc: {
            excludePrivate: true,
            excludeProtected: true,
            excludeInternal: true,
            readme: 'none',
            gitRevision: 'main',
            entryPointStrategy: 'resolve',
            flattenOutputFiles: true,
            hideBreadcrumbs: true,
            fileExtension: '.md',
            useCodeBlocks: true,
            expandObjects: false,
            indexFormat: 'table',
            exclude: ['**/*.test.ts', '**/*.test.tsx', '**/node_modules/**', '**/dist/**'],
          },
          // eslint-disable-next-line no-undef
          watch: process.env.NODE_ENV === 'development',
        }),
      ]),
  starlightLlmsTxt({
    projectName: 'circle-flags-ui Docs (React, Vue, Solid, and Svelte circular flag components)',
    description:
      'Documentation for circle-flags-ui: 400+ circular SVG flags across React, Vue 3, Solid.js, and Svelte 5 (all stable), with TypeScript types, tree-shaking, and SSR verification for Next.js, Nuxt, SolidStart, and SvelteKit.',
    details: `Vibe-coding assistant guidance:

- Start from \`docs/guides/getting-started/installation\`, then choose one framework path (React, Vue 3, Solid.js, or Svelte 5) and keep code examples framework-consistent.
- Prefer named flag imports for smallest bundles. Use \`DynamicFlag\` only when codes are runtime values.
- For runtime strings, normalize with \`trim().toLowerCase()\`, then use \`isFlagCode()\` or \`coerceFlagCode()\`.
- \`FlagUtils.formatCountryCode()\` returns uppercase display text; size presets come from \`FlagSizes\` / \`FlagUtils.sizes\` and use \`xs | sm | md | lg | xl | xxl | xxxl\`.
- \`CircleFlag\` is deprecated. Use named imports or \`DynamicFlag\` in new code.
- CDN usage is for prototypes/sandboxes; for production and offline-first UX, install from npm and bundle locally.

Use \`/llms-small.txt\` for fast context loading, \`/llms-full.txt\` for complete context, and \`/_llms-txt/*.txt\` for focused subsets.`,
    customSets: [
      {
        label: 'Getting Started Guide',
        description:
          'Core onboarding path for coding assistants: install, render flags, style, handle dynamic codes, and apply TypeScript-safe patterns',
        paths: ['**/guides/getting-started/**'],
      },
      {
        label: 'Advanced Usage',
        description:
          'Advanced implementation guidance including FlagUtils, type utilities, and practical CDN tradeoffs',
        paths: ['**/guides/advanced/**'],
      },
      {
        label: 'Migration Guide',
        description:
          'Migration notes from legacy react-circle-flags usage to the current circle-flags-ui patterns',
        paths: ['**/migration/**'],
      },
      {
        label: 'React API Reference',
        description:
          'Typed React package API; framework-specific usage for Vue, Solid, and Svelte is covered in the guides',
        paths: ['**/reference/**'],
      },
    ],
    promote: [
      'docs/guides/getting-started',
      'docs/guides/getting-started/installation',
      'docs/guides/getting-started/usage',
      'reference/api/readme',
    ],
    exclude: [
      'docs/deprecated/**',
      'docs/migration/**',
      'reference/api/functioncircleflag',
      'reference/api/functioncoerceflagcode',
      'reference/api/functionisflagcode',
      'reference/api/interfacecircleflagprops',
      'reference/api/typealiascountrycode',
      'reference/api/typealiasflagcode',
      'reference/api/variableflag_registry',
    ],
    optionalLinks: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/SanKyu-Lab/circle-flags-ui',
        description: 'Source code, issue tracker, and contribution guidelines',
      },
      {
        label: 'NPM (React Package)',
        url: 'https://www.npmjs.com/package/@sankyu/react-circle-flags',
        description: 'Stable React package information and release history',
      },
      {
        label: 'NPM (Vue Package)',
        url: 'https://www.npmjs.com/package/@sankyu/vue-circle-flags',
        description: 'Stable Vue 3 package information and release history',
      },
      {
        label: 'NPM (Solid Package)',
        url: 'https://www.npmjs.com/package/@sankyu/solid-circle-flags',
        description: 'Stable Solid.js package information and release history',
      },
      {
        label: 'NPM (Svelte Package)',
        url: 'https://www.npmjs.com/package/@sankyu/svelte-circle-flags',
        description: 'Stable Svelte 5 package information and release history',
      },
      {
        label: 'LLMs Small Context',
        url: 'https://react-circle-flags.js.org/llms-small.txt',
        description: 'Token-optimized context for fast AI coding assistance',
      },
      {
        label: 'LLMs Full Context',
        url: 'https://react-circle-flags.js.org/llms-full.txt',
        description: 'Complete documentation context for deep reasoning',
      },
    ],
  }),
]

// https://astro.build/config
export default defineConfig({
  site: siteConfig.site,
  base: siteConfig.base,
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'DM Sans',
      cssVariable: '--font-sans',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', '-apple-system', 'sans-serif'],
      optimizedFallbacks: true,
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Fira Code',
      cssVariable: '--font-mono',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Menlo', 'SFMono-Regular', 'ui-monospace', 'monospace'],
      optimizedFallbacks: true,
    },
  ],
  integrations: [
    react(),
    starlight({
      title: siteConfig.title,
      description: siteConfig.description,
      plugins: starlightPlugins,
      customCss: [
        './src/styles/tokens.css',
        './src/styles/transitions.css',
        './src/styles/docs.css',
      ],
      components: {
        Head: './src/components/starlight/DocsHead.astro',
        Header: './src/components/starlight/DocsHeader.astro',
      },
      expressiveCode: {
        themes: ['github-dark-default'],
        useStarlightDarkModeSwitch: false,
        useStarlightUiThemeColors: false,
        styleOverrides: {
          borderRadius: '0.75rem',
          borderColor: 'var(--cf-code-rule)',
          codeBackground: 'var(--cf-code)',
          codeFontFamily: 'var(--font-mono)',
          uiFontFamily: 'var(--font-sans)',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorTabBarBackground: 'var(--cf-code-surface)',
            editorActiveTabBackground: 'var(--cf-code)',
            editorTabBarBorderBottomColor: 'var(--cf-code-rule)',
            terminalTitlebarBackground: 'var(--cf-code-surface)',
            terminalTitlebarBorderBottomColor: 'var(--cf-code-rule)',
            terminalBackground: 'var(--cf-code)',
          },
        },
      },
      logo: {
        src: './src/assets/favicon.svg',
        alt: 'Circle Flags UI',
      },
      favicon: siteConfig.favicon,
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: siteConfig.github.url,
        },
      ],
      sidebar: [
        {
          label: 'Guides',
          items: [
            { label: 'Getting Started', slug: 'docs/guides/getting-started' },
            { label: 'Installation', slug: 'docs/guides/getting-started/installation' },
            { label: 'Basic Usage', slug: 'docs/guides/getting-started/usage' },
            { label: 'Styling', slug: 'docs/guides/getting-started/styling' },
            { label: 'Dynamic Flags', slug: 'docs/guides/getting-started/dynamic-flags' },
            { label: 'TypeScript', slug: 'docs/guides/getting-started/typescript' },
            {
              label: 'Bundle Size & Tree-shaking',
              slug: 'docs/guides/getting-started/bundle-size',
            },
          ],
        },
        {
          label: 'Advanced',
          items: [
            { label: 'SSR Compatibility', slug: 'docs/guides/advanced/ssr-compatibility' },
            { label: 'FlagUtils Toolkit', slug: 'docs/guides/advanced/flag-utils' },
            { label: 'Type Utilities', slug: 'docs/guides/advanced/type-utilities' },
            { label: 'Using CDN', slug: 'docs/guides/advanced/cdn-usage' },
          ],
        },
        {
          label: 'Deprecated',
          items: [{ label: 'CircleFlag', slug: 'docs/deprecated/circleflag' }],
        },
        {
          label: 'Migration',
          items: [
            { label: 'From react-circle-flags', slug: 'docs/migration/from-react-circle-flags' },
          ],
        },
        {
          label: 'React API Reference',
          items: [{ autogenerate: { directory: 'reference/api' } }],
        },
        {
          label: 'Examples',
          items: [
            {
              label: 'Interactive Flag Gallery',
              link: '/',
              attrs: { target: '_blank' },
            },
          ],
        },
        {
          label: 'Related Links',
          items: [
            {
              label: 'LLMs.txt (Entry)',
              link: '/llms.txt',
              attrs: { target: '_blank', rel: 'noreferrer' },
            },
            {
              label: 'LLMs Small (Fast)',
              link: '/llms-small.txt',
              attrs: { target: '_blank', rel: 'noreferrer' },
            },
            {
              label: 'LLMs Full (Complete)',
              link: '/llms-full.txt',
              attrs: { target: '_blank', rel: 'noreferrer' },
            },
            {
              label: 'GitHub Repository',
              link: siteConfig.github.url,
              attrs: { target: '_blank', rel: 'noreferrer' },
            },
            {
              label: 'NPM Package',
              link: siteConfig.npm.url,
              attrs: { target: '_blank', rel: 'noreferrer' },
            },
          ],
        },
      ],
      editLink: {
        baseUrl: `${siteConfig.github.url}/blob/main/website/`,
      },
    }),
  ],
  // Build options
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // Pre-bundle the Shiki grammars and theme up front: discovered-at-request-time they
      // trigger repeated dev re-optimizations that wedge the deps cache with stale hashes.
      include: [
        '@shikijs/langs/bash',
        '@shikijs/langs/tsx',
        '@shikijs/langs/vue',
        '@shikijs/langs/svelte',
        '@shikijs/themes/github-dark-default',
        'shiki/core',
        'shiki/engine/javascript',
      ],
    },
    resolve: {
      alias: [
        {
          find: /^@sankyu\/react-circle-flags\/flags\/(.*)$/,
          replacement: `${reactPkgDistFlagsDir}$1.mjs`,
        },
        { find: '@sankyu/react-circle-flags', replacement: reactPkgEntry },
        { find: /^@sankyu\/react-circle-flags\/(.*)$/, replacement: `${reactPkgSrcDir}$1` },
        { find: '@sankyu/circle-flags-core', replacement: corePkgEntry },
        { find: /^@sankyu\/circle-flags-core\/(.*)$/, replacement: `${corePkgSrcDir}$1` },
      ],
    },
    server: {
      fs: {
        allow: ['..'],
      },
    },
    build: {
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          assetFileNames: assetInfo => {
            // Keep font files in _astro/files directory to match CSS references
            if (assetInfo.names.some(name => /\.(woff|woff2|ttf|eot)$/.test(name))) {
              return '_astro/files/[name][extname]'
            }
            return '_astro/[name]-[hash][extname]'
          },
        },
      },
    },
  },
})
