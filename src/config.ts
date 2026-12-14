import type { LucideIcon } from '@wso2/oxygen-ui-icons-react'
import { FolderKanban, House } from '@wso2/oxygen-ui-icons-react'

/**
 * Product name. Shown in the header and at the end of every browser tab title
 * ("Projects | My app"). Change it once here when you start a new app.
 */
export const PRODUCT_NAME = 'My app'

export interface NavItem {
  /** Unique id; also used to mark the active sidebar item. */
  id: string
  /** Sentence case: "API keys", not "API Keys". */
  label: string
  path: string
  icon: LucideIcon
}

/** Sidebar items, in order. Add an entry here and a matching route in App.tsx. */
export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/', icon: House },
  { id: 'projects', label: 'Projects', path: '/projects', icon: FolderKanban },
]

/** Builds a browser tab title in the "[Page] | [Product]" format. */
export function tabTitle(...parts: string[]): string {
  return [...parts, PRODUCT_NAME].join(' | ')
}
