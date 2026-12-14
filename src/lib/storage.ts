/**
 * Where a list of records is kept. Pages only use this interface, so the
 * browser store below can be replaced with an API-backed store later.
 */
export interface CollectionStore<T> {
  /** Returns null when nothing has been saved yet, so the caller can seed sample data. */
  load(): T[] | null
  save(items: T[]): void
}

/**
 * Keeps records in localStorage under `key`. `isItem` checks each saved record,
 * so stale or hand-edited data is dropped instead of crashing the page.
 * Version the key (":v1") and bump it when the record shape changes.
 */
export function createLocalStore<T>(key: string, isItem: (value: unknown) => value is T): CollectionStore<T> {
  return {
    load() {
      try {
        const raw = localStorage.getItem(key)
        if (raw === null) return null
        const parsed: unknown = JSON.parse(raw)
        return Array.isArray(parsed) ? parsed.filter(isItem) : []
      } catch {
        // Storage is unavailable or the saved value is not valid JSON.
        return []
      }
    },
    save(items) {
      try {
        localStorage.setItem(key, JSON.stringify(items))
      } catch {
        // Storage is unavailable or full; records stay in memory for this visit.
      }
    },
  }
}
