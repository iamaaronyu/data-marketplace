import type { DatasetEntity } from '@/types/dataset'

export function PropertiesTab({ dataset }: { dataset: DatasetEntity | null }) {
  if (!dataset) return null

  const props: Record<string, string> = {
    URN: dataset.urn,
    平台: dataset.platform,
    类型: dataset.type,
    状态: dataset.status || 'ACTIVE',
    ...(dataset.properties || {}),
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {Object.entries(props).map(([k, v], i) => (
            <tr key={k} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
              <td className="px-4 py-2.5 font-medium text-gray-500 w-40">{k}</td>
              <td className="px-4 py-2.5 text-gray-700 font-mono text-xs break-all">{v || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
