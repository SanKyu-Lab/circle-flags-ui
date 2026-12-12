import { useEffect, type RefObject } from 'react'
import { X } from 'lucide-react'
import { FlagSizes } from '@sankyu/react-circle-flags'
import type { FlagInfo } from '../../utils/flagData'
import { TYPE_LABELS } from '../../utils/flagData'
import FrameworkCodePanel from '../ui/FrameworkCodePanel'
import { flagComponentMap } from './flagComponent'

interface FlagDetailPanelProps {
  flag: FlagInfo
  onClose: () => void
  innerRef: RefObject<HTMLDivElement | null>
}

const previewSizes = [FlagSizes.md, FlagSizes.lg, FlagSizes.xl] as const

export default function FlagDetailPanel({ flag, onClose, innerRef }: FlagDetailPanelProps) {
  const FlagComponent = flagComponentMap[flag.componentName]

  useEffect(() => {
    innerRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [innerRef, onClose])

  if (!FlagComponent) {
    return null
  }

  const facts = [
    { term: 'Region', value: flag.region },
    { term: 'Capital', value: flag.capital },
    { term: 'Type', value: TYPE_LABELS[flag.type] },
    { term: 'Currency', value: flag.currency },
    { term: 'Languages', value: flag.languages.join(', ') || undefined },
    { term: 'Alpha-3', value: flag.alpha3 },
    { term: 'Numeric', value: flag.numeric },
    { term: 'Locale', value: flag.defaultLocale },
  ].filter((fact): fact is { term: string; value: string } => Boolean(fact.value))

  const factRows: Array<Array<{ term: string; value: string }>> = []
  for (let i = 0; i < facts.length; i += 2) {
    factRows.push(facts.slice(i, i + 2))
  }

  return (
    <div
      role="dialog"
      aria-label={`${flag.displayName ?? flag.countryName} flag details`}
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:bottom-6 sm:left-1/2 sm:w-full sm:max-w-2xl sm:-translate-x-1/2 sm:px-0 sm:pb-0"
    >
      <div
        ref={innerRef}
        tabIndex={-1}
        className="max-h-[75dvh] overflow-y-auto rounded-xl border border-rule bg-card shadow-float outline-none"
      >
        <div className="flex items-start gap-5 border-b border-rule p-5">
          <FlagComponent width={FlagSizes.xl} height={FlagSizes.xl} aria-hidden />
          <div className="flex min-w-0 flex-1 flex-wrap items-end gap-x-6 gap-y-3">
            <div className="min-w-0 flex-1">
              <p className="text-label font-mono uppercase text-ink-3">
                {flag.code} · {flag.componentName}
              </p>
              <h2 className="mt-1 text-heading text-ink">{flag.displayName ?? flag.countryName}</h2>
            </div>
            <div className="flex items-end gap-3" aria-hidden>
              {previewSizes.map(size => (
                <div key={size} className="flex flex-col items-center gap-1">
                  <FlagComponent width={size} height={size} />
                  <span className="text-label font-mono text-ink-3 tabular-nums">{size}px</span>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-ink-3 outline-none hover:bg-sunken hover:text-ink focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {factRows.length > 0 ? (
          <dl className="border-b border-rule px-5">
            {factRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid gap-x-6 gap-y-3 border-t border-rule py-3 sm:grid-cols-2"
              >
                {row.map(fact => (
                  <div key={fact.term} className="flex min-w-0 items-baseline gap-3">
                    <dt className="w-20 shrink-0 text-label font-mono uppercase text-ink-3">
                      {fact.term}
                    </dt>
                    <dd className="truncate text-body text-ink tabular-nums" title={fact.value}>
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </div>
            ))}
          </dl>
        ) : null}

        <FrameworkCodePanel flagCode={flag.code} componentName={flag.componentName} />

        <p className="border-t border-rule px-5 py-3 text-body text-ink-3">
          Solid named-import flags take <code>class</code> or <code>className</code>.
        </p>
      </div>
    </div>
  )
}
