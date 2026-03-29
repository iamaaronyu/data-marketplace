import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/ui/Badge'
import { encodeUrn, getPlatformColor } from '@/utils/urn'
import { EmptyState } from '@/components/ui/EmptyState'
import type { DatasetEntity } from '@/types/dataset'

interface DatasetTableProps {
  datasets: DatasetEntity[]
}

export function DatasetTable({ datasets }: DatasetTableProps) {
  if (datasets.length === 0) return <EmptyState description="尝试调整搜索条件或筛选器" />

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50">
            <th className="text-left px-4 py-3 font-medium text-gray-500">数据集</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500">平台</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500">标签</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500">所有者</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500">状态</th>
          </tr>
        </thead>
        <tbody>
          {datasets.map((d, i) => {
            const color = getPlatformColor(d.platform)
            return (
              <tr
                key={d.urn}
                className={`border-b border-gray-50 hover:bg-blue-50 transition-colors ${
                  i === datasets.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <Link
                    to={`/dataset/${encodeUrn(d.urn)}`}
                    className="font-medium text-gray-800 hover:text-blue-600 transition-colors"
                  >
                    {d.name}
                  </Link>
                  {d.description && (
                    <p className="text-xs text-gray-400 truncate max-w-xs mt-0.5">{d.description}</p>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-gray-600">{d.platform}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {(d.tags || []).slice(0, 3).map((tag) => (
                      <span key={tag.urn} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 text-xs rounded">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {(d.owners || []).length > 0
                    ? d.owners!.map((o) => o.name).join(', ')
                    : '-'}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={d.status} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
