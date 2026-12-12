import { useEffect, useState } from 'react'
import githubDarkDefault from '@shikijs/themes/github-dark-default'
import bash from '@shikijs/langs/bash'
import tsx from '@shikijs/langs/tsx'
import vue from '@shikijs/langs/vue'
import svelte from '@shikijs/langs/svelte'
import { createHighlighterCore, type ThemedToken } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

// Grammars load statically so highlighting never depends on runtime module resolution;
// vite's dev dep-optimizer 404s on these bare-specifier dynamic imports.
export const highlightLanguages = { bash, tsx, vue, svelte } as const

export type HighlightLanguage = keyof typeof highlightLanguages

const highlighterPromise = createHighlighterCore({
  themes: [githubDarkDefault],
  langs: [bash, tsx, vue, svelte],
  engine: createJavaScriptRegexEngine(),
})

interface HighlightResult {
  code: string
  lines: ThemedToken[][]
}

export function useShikiTokens(code: string, lang: HighlightLanguage) {
  const [result, setResult] = useState<HighlightResult | null>(null)

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      const highlighter = await highlighterPromise
      const { tokens } = highlighter.codeToTokens(code, { lang, theme: githubDarkDefault })
      if (!cancelled) setResult({ code, lines: tokens })
    }
    run().catch((error: Error) => {
      console.error(`Failed to highlight ${lang} code with Shiki`, error)
    })

    return () => {
      cancelled = true
    }
  }, [code, lang])

  return result?.code === code ? result.lines : null
}
