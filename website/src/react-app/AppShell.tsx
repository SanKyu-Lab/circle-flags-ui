import { Suspense, useMemo, type ComponentType, type ReactNode } from 'react'
import NavigationBar from './components/layout/NavigationBar'
import AppFooter from './components/layout/AppFooter'
import HomePage from './components/pages/HomePage'
import { useSpaPathRouter } from './routing/useSpaPathRouter'
import { toRouteHref, withBasePath } from './routing/paths'
import { getFlagCount } from './utils/flagData'
import type { Route } from './routing/paths'
import type { NavItem } from './components/layout/NavigationBar'

interface AppShellProps {
  initialRoute?: Route
  browseComponent: ComponentType<{ flagCount: number }>
  wrapBrowseInSuspense?: boolean
  browseFallback?: ReactNode
}

export const appNavItems: readonly NavItem[] = [
  { label: 'Home', href: toRouteHref('home') },
  { label: 'Browse', href: toRouteHref('browse') },
  { label: 'Docs', href: withBasePath('docs/guides/getting-started/') },
  {
    label: 'GitHub',
    href: 'https://github.com/SanKyu-Lab/circle-flags-ui',
    external: true,
  },
]

const defaultBrowseFallback = (
  <p className="py-24 text-center text-body text-ink-3">Loading flags…</p>
)

export default function AppShell({
  initialRoute = 'home',
  browseComponent: BrowseComponent,
  wrapBrowseInSuspense = true,
  browseFallback = defaultBrowseFallback,
}: AppShellProps) {
  const { route, currentPath, navigate } = useSpaPathRouter(initialRoute)
  const flagCount = useMemo(() => getFlagCount(), [])

  const browsePage = <BrowseComponent flagCount={flagCount} />

  return (
    <div className="relative min-h-dvh bg-paper text-ink">
      <NavigationBar items={appNavItems} activeHref={currentPath} onNavigate={navigate} />

      <main className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Home renders outside Suspense so the landing page ships as a complete, resolved
            document. The home entry lazy-loads the browse page behind this boundary; route
            changes run in a transition, so React keeps the current page visible while the lazy
            chunk loads. The browse entry passes its page in statically with no boundary. */}
        {route === 'home' ? (
          <HomePage
            flagCount={flagCount}
            onBrowse={() => navigate('browse')}
            onFlagSelect={code => navigate('browse', `?countryCode=${encodeURIComponent(code)}`)}
          />
        ) : wrapBrowseInSuspense ? (
          <Suspense fallback={browseFallback}>{browsePage}</Suspense>
        ) : (
          browsePage
        )}
      </main>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <AppFooter />
      </div>
    </div>
  )
}
