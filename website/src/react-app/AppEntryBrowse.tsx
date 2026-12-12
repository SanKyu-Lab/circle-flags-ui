import './index.css'
import { StrictMode } from 'react'
import AppBrowse from './AppBrowse'
import { NuqsAdapter } from 'nuqs/adapters/react'

export default function AppEntryBrowse() {
  return (
    <StrictMode>
      <NuqsAdapter>
        <AppBrowse />
      </NuqsAdapter>
    </StrictMode>
  )
}
