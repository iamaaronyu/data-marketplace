import { useState, useEffect } from 'react'
import { getDatasetDetail } from '@/api/datasets'
import type { DatasetEntity } from '@/types/dataset'

export function useDatasetDetail(urn: string | undefined) {
  const [dataset, setDataset] = useState<DatasetEntity | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!urn) return
    let cancelled = false
    setLoading(true)
    setError(null)
    getDatasetDetail(urn)
      .then((data) => { if (!cancelled) setDataset(data) })
      .catch((e) => { if (!cancelled) setError(e instanceof Error ? e.message : '加载失败') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [urn])

  return { dataset, loading, error }
}
