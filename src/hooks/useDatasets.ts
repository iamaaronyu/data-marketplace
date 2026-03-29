import { useState, useEffect, useCallback, useRef } from 'react'
import { searchDatasets } from '@/api/datasets'
import type { DatasetEntity, SearchFilter } from '@/types/dataset'

interface UseDatasetsOptions {
  query?: string
  filters?: SearchFilter[]
  pageSize?: number
}

interface UseDatasetsResult {
  datasets: DatasetEntity[]
  total: number
  page: number
  loading: boolean
  error: string | null
  setPage: (page: number) => void
  refresh: () => void
}

export function useDatasets({
  query = '*',
  filters,
  pageSize = 20,
}: UseDatasetsOptions = {}): UseDatasetsResult {
  const [datasets, setDatasets] = useState<DatasetEntity[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  // Stable serialized filters to avoid infinite re-renders
  const filtersKey = JSON.stringify(filters ?? [])
  const prevQueryRef = useRef<string>('')
  const prevFiltersRef = useRef<string>('')

  // Reset to page 1 when query/filters change
  useEffect(() => {
    if (prevQueryRef.current !== query || prevFiltersRef.current !== filtersKey) {
      prevQueryRef.current = query
      prevFiltersRef.current = filtersKey
      setPage(1)
    }
  }, [query, filtersKey])

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await searchDatasets({
        query: query || '*',
        start: (page - 1) * pageSize,
        count: pageSize,
        filters: filters ?? [],
      })
      setDatasets(result.entities)
      setTotal(result.total)
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载失败')
      setDatasets([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, page, pageSize, filtersKey, refreshKey])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return {
    datasets,
    total,
    page,
    loading,
    error,
    setPage,
    refresh: () => setRefreshKey((k) => k + 1),
  }
}
