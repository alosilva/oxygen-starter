/**
 * Development-only accessibility check (not included in production builds).
 *
 * Runs axe-core on what is currently on screen and logs WCAG problems, such as
 * text contrast below 4.5:1, to the browser console. It runs once after the page
 * loads. Open a drawer or dialog, or switch light/dark mode, then run
 * `checkA11y()` in the console to check that state too.
 */
declare global {
  interface Window {
    checkA11y?: () => Promise<number>
  }
}

async function checkA11y(): Promise<number> {
  const { default: axe } = await import('axe-core')
  const { violations } = await axe.run(document, { resultTypes: ['violations'] })
  const scheme = document.documentElement.getAttribute('data-color-scheme') ?? 'unknown'
  if (violations.length === 0) {
    console.info(`[a11y] No violations (${scheme} mode).`)
    return 0
  }
  console.groupCollapsed(`[a11y] ${violations.length} violation(s) (${scheme} mode)`)
  for (const v of violations) {
    console.warn(`${v.id} (${v.impact}): ${v.help}`, v.helpUrl)
    for (const node of v.nodes) console.warn('  ', node.target.join(' '), '\n  ', node.failureSummary)
  }
  console.groupEnd()
  return violations.length
}

export function installA11yCheck(): void {
  window.checkA11y = checkA11y
  window.addEventListener('load', () => setTimeout(() => void checkA11y(), 1500), { once: true })
  if (document.readyState === 'complete') setTimeout(() => void checkA11y(), 1500)
}
