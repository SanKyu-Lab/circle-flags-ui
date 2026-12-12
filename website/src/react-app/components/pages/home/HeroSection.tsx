import { ArrowRight, ArrowUpRight, Terminal } from 'lucide-react'
import LinkButton from '../../ui/LinkButton'
import CopyButton from '../../ui/CopyButton'
import { toRouteHref, withBasePath } from '../../../routing/paths'
import SpecimenPanel from './SpecimenPanel'

interface HeroSectionProps {
  flagCount: number
  onBrowse: () => void
}

const installCommand = 'pnpm add @sankyu/react-circle-flags'

export default function HeroSection({ flagCount, onBrowse }: HeroSectionProps) {
  return (
    <section className="grid items-center gap-12 py-14 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-8 lg:py-16">
      <div className="lg:col-span-5 lg:pr-6">
        <p className="text-label font-mono uppercase text-ink-3">Typed SVG flag components</p>

        <h1 tabIndex={-1} className="mt-4 max-w-xl text-display text-ink outline-none">
          Circular flags as typed components.
        </h1>

        <p className="mt-6 max-w-lg text-lede text-ink-2">
          <span className="tabular-nums">{flagCount}</span> SVG flags for React, Vue, Solid, and
          Svelte. One component per flag, rendered as an inline element, tree-shaken per import.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton
            href={toRouteHref('browse')}
            variant="solid"
            onClick={event => {
              event.preventDefault()
              onBrowse()
            }}
          >
            Browse flags
            <ArrowRight className="h-4 w-4" aria-hidden />
          </LinkButton>
          <LinkButton href={withBasePath('docs/guides/getting-started/')}>
            Read the docs
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </LinkButton>
        </div>

        <div className="mt-10 max-w-md">
          <p className="text-label font-mono uppercase text-ink-3">Install</p>
          <div className="mt-2 flex items-center gap-2 border-y border-rule py-2.5">
            <Terminal className="h-4 w-4 shrink-0 text-ink-3" aria-hidden />
            <code className="min-w-0 flex-1 truncate text-body text-ink-2">{installCommand}</code>
            <CopyButton text={installCommand} label="Copy install command" />
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7">
        <SpecimenPanel />
      </div>
    </section>
  )
}
