import { useState } from 'react'
import CopyButton from './CopyButton'
import HighlightedCode from './HighlightedCode'
import { withBasePath } from '../../routing/paths'
import { frameworks, type FrameworkId } from '../../utils/frameworks'

interface FrameworkCodePanelProps {
  flagCode: string
  componentName: string
}

/**
 * Dark code panel that shows the install command and a usage snippet for one flag,
 * switchable between the four framework packages. The snippet always matches the
 * selected framework.
 */
export default function FrameworkCodePanel({ flagCode, componentName }: FrameworkCodePanelProps) {
  const [frameworkId, setFrameworkId] = useState<FrameworkId>('react')
  const framework = frameworks.find(item => item.id === frameworkId) ?? frameworks[0]
  const installCommand = `pnpm add ${framework.packageName}`
  const usage = framework.usage(flagCode, componentName)

  return (
    <div className="bg-code text-code-ink">
      <div
        role="group"
        aria-label="Framework"
        className="flex gap-1 overflow-x-auto border-b border-code-rule px-3 py-2"
      >
        {frameworks.map(item => {
          const isActive = item.id === frameworkId
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFrameworkId(item.id)}
              className={`inline-flex min-h-9 shrink-0 items-center gap-2 rounded-md px-3 text-body outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent ${
                isActive ? 'bg-code-surface text-code-ink' : 'text-code-muted hover:text-code-ink'
              }`}
            >
              <img
                src={withBasePath(item.icon)}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 object-contain"
              />
              {item.label}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-3 border-b border-code-rule py-2 pr-3 pl-5">
        <div className="flex min-w-0 flex-1 overflow-x-auto">
          <span className="text-body leading-relaxed text-code-muted select-none">$&nbsp;</span>
          <HighlightedCode code={installCommand} lang="bash" />
        </div>
        <CopyButton text={installCommand} label="Copy install command" tone="code" />
      </div>

      <div className="relative">
        <div className="absolute top-2 right-3">
          <CopyButton text={usage} label="Copy usage example" tone="code" />
        </div>
        <div className="min-h-32 overflow-x-auto px-5 py-5 pr-14">
          <HighlightedCode code={usage} lang={framework.lang} />
        </div>
      </div>
    </div>
  )
}
