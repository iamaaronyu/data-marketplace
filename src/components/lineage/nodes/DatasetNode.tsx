import { Handle, Position } from '@xyflow/react'
import { getPlatformColor } from '@/utils/urn'
import type { LineageNodeData } from '@/types/lineage'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DatasetNode({ data, selected }: { data: LineageNodeData; selected: boolean; [key: string]: any }) {
  const color = getPlatformColor(data.platform)

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border-2 transition-all cursor-pointer ${
        data.isRoot
          ? 'border-blue-500 shadow-blue-100'
          : selected
          ? 'border-blue-400'
          : 'border-gray-200 hover:border-gray-300'
      }`}
      style={{ minWidth: 160 }}
    >
      <Handle type="target" position={Position.Left} style={{ background: '#94a3b8' }} />

      <div className="px-3 py-2">
        {/* Platform indicator */}
        <div className="flex items-center gap-2 mb-1">
          <span
            className="inline-block w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs text-gray-400 uppercase tracking-wide">{data.platform}</span>
        </div>

        {/* Dataset name */}
        <div
          className={`text-sm font-semibold truncate max-w-36 ${
            data.isRoot ? 'text-blue-700' : 'text-gray-800'
          }`}
          title={data.name}
        >
          {data.name}
        </div>
      </div>

      <Handle type="source" position={Position.Right} style={{ background: '#94a3b8' }} />
    </div>
  )
}
