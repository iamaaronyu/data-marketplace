import { X, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { encodeUrn, getPlatformColor } from '@/utils/urn'
import type { LineageNodeData } from '@/types/lineage'

interface LineageSidebarProps {
  node: LineageNodeData | null
  onClose: () => void
}

export function LineageSidebar({ node, onClose }: LineageSidebarProps) {
  if (!node) return null

  const color = getPlatformColor(node.platform)

  return (
    <div className="w-72 bg-white border-l border-gray-200 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <span className="text-sm font-semibold text-gray-700">节点详情</span>
        <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-400">
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
          <span className="text-xs text-gray-500 uppercase tracking-wide">{node.platform}</span>
          {node.isRoot && (
            <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded">当前节点</span>
          )}
        </div>

        <h3 className="text-base font-bold text-gray-800 mb-4 break-all">{node.name}</h3>

        <div className="space-y-2 text-sm">
          <div>
            <span className="text-gray-400 text-xs uppercase tracking-wide">类型</span>
            <p className="mt-0.5 text-gray-700">{node.type}</p>
          </div>
          <div>
            <span className="text-gray-400 text-xs uppercase tracking-wide">URN</span>
            <p className="mt-0.5 text-gray-500 text-xs break-all font-mono leading-relaxed">{node.urn}</p>
          </div>
        </div>

        {!node.isRoot && (
          <Link
            to={`/dataset/${encodeUrn(node.urn)}`}
            className="mt-4 flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
          >
            <ExternalLink size={14} />
            查看数据集详情
          </Link>
        )}
      </div>
    </div>
  )
}
