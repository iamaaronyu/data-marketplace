import { Link } from 'react-router-dom'
import { GitMerge, User } from 'lucide-react'
import { StatusBadge } from '@/components/ui/Badge'
import { encodeUrn, getPlatformColor } from '@/utils/urn'
import type { DatasetEntity } from '@/types/dataset'

interface DatasetCardProps {
  dataset: DatasetEntity
}

export function DatasetCard({ dataset }: DatasetCardProps) {
  const color = getPlatformColor(dataset.platform)

  return (
    <Link
      to={`/dataset/${encodeUrn(dataset.urn)}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-blue-200 transition-all group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs text-gray-400 uppercase tracking-wide">{dataset.platform}</span>
        </div>
        <StatusBadge status={dataset.status} />
      </div>

      {/* Name */}
      <h3 className="text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors truncate mb-2" title={dataset.name}>
        {dataset.name}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-500 line-clamp-2 mb-3 min-h-[2.5rem]">
        {dataset.description || '暂无描述'}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {/* Tags */}
        <div className="flex gap-1 flex-wrap">
          {(dataset.tags || []).slice(0, 2).map((tag) => (
            <span key={tag.urn} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 text-xs rounded">
              {tag.name}
            </span>
          ))}
          {(dataset.tags || []).length > 2 && (
            <span className="px-1.5 py-0.5 bg-gray-100 text-gray-400 text-xs rounded">
              +{dataset.tags!.length - 2}
            </span>
          )}
        </div>

        {/* Owners + Lineage hint */}
        <div className="flex items-center gap-3 text-gray-400">
          {(dataset.owners || []).length > 0 && (
            <span className="flex items-center gap-1 text-xs">
              <User size={11} />
              {dataset.owners!.length}
            </span>
          )}
          <span className="flex items-center gap-1 text-xs">
            <GitMerge size={11} />
            血缘
          </span>
        </div>
      </div>
    </Link>
  )
}
