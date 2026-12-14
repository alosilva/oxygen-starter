import { useCallback, useEffect, useState } from 'react'
import type { CollectionStore } from './storage'

/** Fields every stored record has. */
export interface Entity {
  id: string
  createdAt: string
  updatedAt: string
}

/** The fields a person edits: a record without its id and timestamps. */
export type Draft<T extends Entity> = Omit<T, keyof Entity>

export interface Collection<T extends Entity> {
  items: T[]
  add: (draft: Draft<T>) => T
  update: (id: string, changes: Partial<Draft<T>>) => void
  remove: (id: string) => void
}

/**
 * Add, update and remove records, saved through `store`. `seed` runs only when
 * the store has never been saved, to show sample data on the first visit.
 */
export function useCollection<T extends Entity>(store: CollectionStore<T>, seed: () => T[] = () => []): Collection<T> {
  const [items, setItems] = useState<T[]>(() => store.load() ?? seed())

  useEffect(() => {
    store.save(items)
  }, [store, items])

  const add = useCallback((draft: Draft<T>) => {
    const now = new Date().toISOString()
    const item = { ...draft, id: crypto.randomUUID(), createdAt: now, updatedAt: now } as T
    setItems((prev) => [item, ...prev])
    return item
  }, [])

  const update = useCallback((id: string, changes: Partial<Draft<T>>) => {
    const now = new Date().toISOString()
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...changes, updatedAt: now } : item)))
  }, [])

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return { items, add, update, remove }
}
