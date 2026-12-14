import { useMemo, useState } from 'react'

export type SortDirection = 'asc' | 'desc'

export interface ListingOptions<T, F extends string> {
  /** Text each record is searched by. */
  searchText: (item: T) => string
  /** One comparator per sortable column, in ascending order. */
  comparators: Record<F, (a: T, b: T) => number>
  rowsPerPage?: number
}

/**
 * Search, sort and paging state for a ListingTable page. Pass `search`, the sort
 * values and `onSortChange` to ListingTable.Provider, and render `pageItems`.
 */
export function useListing<T, F extends string>(items: T[], options: ListingOptions<T, F>) {
  const { searchText, comparators } = options
  const [search, setSearchValue] = useState('')
  const [sortField, setSortField] = useState<F | undefined>()
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPageValue] = useState(options.rowsPerPage ?? 10)

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase()
    const filtered = query ? items.filter((item) => searchText(item).toLowerCase().includes(query)) : items
    if (!sortField) return filtered
    const sorted = [...filtered].sort(comparators[sortField])
    return sortDirection === 'asc' ? sorted : sorted.reverse()
  }, [items, search, sortField, sortDirection, searchText, comparators])

  // Stay on a page that still has rows after a delete or a narrower search.
  const lastPage = Math.max(0, Math.ceil(visibleItems.length / rowsPerPage) - 1)
  const currentPage = Math.min(page, lastPage)
  const pageItems = visibleItems.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage)

  return {
    search,
    setSearch: (value: string) => {
      setSearchValue(value)
      setPage(0)
    },
    sortField,
    sortDirection,
    onSortChange: (field: string, direction: SortDirection) => {
      setSortField(field as F)
      setSortDirection(direction)
    },
    page: currentPage,
    setPage,
    rowsPerPage,
    setRowsPerPage: (value: number) => {
      setRowsPerPageValue(value)
      setPage(0)
    },
    /** Every record that matches the search, sorted. */
    visibleItems,
    /** The records on the current page. */
    pageItems,
  }
}
