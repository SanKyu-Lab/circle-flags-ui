import AppShell from './AppShell'
import BrowserPage from './components/pages/BrowserPage'
import type { Route } from './routing/paths'

interface AppBrowseProps {
  initialRoute?: Route
}

export default function AppBrowse({ initialRoute = 'browse' }: AppBrowseProps) {
  return (
    <AppShell
      initialRoute={initialRoute}
      browseComponent={BrowserPage}
      wrapBrowseInSuspense={false}
    />
  )
}
