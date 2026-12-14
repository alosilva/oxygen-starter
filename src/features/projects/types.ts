import type { Draft, Entity } from '../../lib/useCollection'

export type ProjectStatus = 'active' | 'paused' | 'archived'

export interface Project extends Entity {
  name: string
  description: string
  status: ProjectStatus
}

export type ProjectDraft = Draft<Project>

export const STATUSES: { value: ProjectStatus; label: string; color: 'success' | 'default' }[] = [
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'paused', label: 'Paused', color: 'default' },
  { value: 'archived', label: 'Archived', color: 'default' },
]

export function statusInfo(status: ProjectStatus) {
  return STATUSES.find((s) => s.value === status) ?? STATUSES[0]
}
