import { createLocalStore } from '../../lib/storage'
import type { Project, ProjectStatus } from './types'

const STATUS_VALUES: ProjectStatus[] = ['active', 'paused', 'archived']

function isProject(value: unknown): value is Project {
  if (typeof value !== 'object' || value === null) return false
  const p = value as Record<string, unknown>
  return (
    typeof p.id === 'string' &&
    typeof p.name === 'string' &&
    typeof p.description === 'string' &&
    STATUS_VALUES.includes(p.status as ProjectStatus) &&
    typeof p.createdAt === 'string' &&
    typeof p.updatedAt === 'string'
  )
}

export const projectStore = createLocalStore<Project>('oxygen-starter:projects:v1', isProject)

/** Shown on the first visit only. Delete this when you connect real data. */
export function createSampleProjects(): Project[] {
  const now = new Date().toISOString()
  const make = (name: string, description: string, status: ProjectStatus): Project => ({
    id: crypto.randomUUID(),
    name,
    description,
    status,
    createdAt: now,
    updatedAt: now,
  })
  return [
    make('Customer portal', 'Self-service account and billing pages.', 'active'),
    make('Payments API', 'Card and bank transfer processing.', 'active'),
    make('Mobile app', '', 'paused'),
    make('Legacy dashboard', 'Replaced by the customer portal.', 'archived'),
  ]
}
