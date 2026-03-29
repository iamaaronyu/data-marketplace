import { User, Tag } from 'lucide-react'
import type { DatasetEntity } from '@/types/dataset'

export function OverviewTab({ dataset }: { dataset: DatasetEntity | null }) {
  if (!dataset) return null

  return (
    <div className="space-y-6">
      {/* Description */}
      <section>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">描述</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          {dataset.description || '暂无描述'}
        </p>
      </section>

      {/* Owners */}
      {(dataset.owners || []).length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <span className="flex items-center gap-1.5"><User size={13} /> 所有者</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {dataset.owners!.map((owner) => (
              <div key={owner.urn} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
                  {owner.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-gray-700">{owner.name}</span>
                {owner.type && <span className="text-xs text-gray-400">({owner.type})</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tags */}
      {(dataset.tags || []).length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <span className="flex items-center gap-1.5"><Tag size={13} /> 标签</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {dataset.tags!.map((tag) => (
              <span key={tag.urn} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-100">
                {tag.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Schema */}
      {(dataset.schema || []).length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">字段</h3>
          <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-white">
                  <th className="text-left px-4 py-2 text-gray-500 font-medium">字段名</th>
                  <th className="text-left px-4 py-2 text-gray-500 font-medium">类型</th>
                  <th className="text-left px-4 py-2 text-gray-500 font-medium">描述</th>
                </tr>
              </thead>
              <tbody>
                {dataset.schema!.map((field) => (
                  <tr key={field.fieldPath} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-2 font-mono text-xs text-gray-800">{field.fieldPath}</td>
                    <td className="px-4 py-2 text-xs text-purple-600">{field.nativeDataType}</td>
                    <td className="px-4 py-2 text-xs text-gray-500">{field.description || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}
