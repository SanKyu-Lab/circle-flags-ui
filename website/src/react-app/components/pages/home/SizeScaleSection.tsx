import { FlagSizes } from '@sankyu/react-circle-flags'
import { FlagJp } from '@sankyu/react-circle-flags/flags/jp'
import RuledSection from '../../ui/RuledSection'

const sizeNames = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl'] as const

export default function SizeScaleSection() {
  return (
    <RuledSection
      id="sizes"
      title="Sized on a fixed scale."
      intro={
        <>
          Seven presets cover favicon to hero. Pass a number to size a flag anywhere between them;
          the artwork stays sharp at any pixel size.
        </>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <thead>
            <tr className="border-y border-rule">
              <th scope="col" className="py-3 pr-4 text-label font-mono uppercase text-ink-3">
                Size
              </th>
              <th scope="col" className="py-3 pr-4 text-label font-mono uppercase text-ink-3">
                Sample
              </th>
              <th scope="col" className="py-3 text-label font-mono uppercase text-ink-3">
                Usage
              </th>
            </tr>
          </thead>
          <tbody>
            {sizeNames.map(name => {
              const px = FlagSizes[name]
              return (
                <tr key={name} className="border-b border-rule">
                  <td className="py-5 pr-4">
                    <code className="font-mono text-body text-ink">{name}</code>
                    <span className="ml-3 text-body text-ink-3 tabular-nums">{px}px</span>
                  </td>
                  <td className="py-5 pr-4">
                    <FlagJp width={px} height={px} aria-hidden />
                  </td>
                  <td className="py-5">
                    <code className="text-body text-ink-2">{`<FlagJp width={${px}} height={${px}} />`}</code>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </RuledSection>
  )
}
