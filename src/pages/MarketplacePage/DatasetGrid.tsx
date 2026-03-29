import { DatasetCard } from './DatasetCard'
import { EmptyState } from '@/components/ui/EmptyState'
import type { DatasetEntity } from '@/types/dataset'

interface DatasetGridProps {
  datasets: DatasetEntity[]
}

export function DatasetGrid({ datasets }: DatasetGridProps) {
  if (datasets.length === 0) return <EmptyState description="尝试调整搜索条件或筛选器" />

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {datasets.map((d) => (
        <DatasetCard key={d.urn} dataset={d} />
      ))}
    </div>
  )
}
