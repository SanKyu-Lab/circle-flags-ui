import { lazy } from 'react'
import AppShell from './AppShell'
import type { Route } from './routing/paths'

const BrowserPage = lazy(() => import('./components/pages/BrowserPage'))

interface AppProps {
  initialRoute?: Route
}

export default function App({ initialRoute = 'home' }: AppProps) {
  return <AppShell initialRoute={initialRoute} browseComponent={BrowserPage} />
}
