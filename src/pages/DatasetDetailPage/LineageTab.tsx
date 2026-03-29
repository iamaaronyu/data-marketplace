import { useState } from 'react'
import { LineageGraph } from '@/components/lineage/LineageGraph'
import { LineageSidebar } from '@/components/lineage/LineageSidebar'
import { useLineage } from '@/hooks/useLineage'
import type { LineageDirection, LineageNodeData } from '@/types/lineage'

export function LineageTab({ urn }: { urn: string }) {
  const [direction, setDirection] = useState<LineageDirection>('BOTH')
  const [selectedNode, setSelectedNode] = useState<LineageNodeData | null>(null)
  const { flowGraph, loading, error } = useLineage(urn, direction)

  return (
    <div className="flex flex-col h-full">
      {/* Controls */}
      <div className="flex items-center gap-3 mb-3 flex-shrink-0">
        <label className="text-sm text-gray-500">方向：</label>
        <select
          value={direction}
          onChange={(e) => setDirection(e.target.value as LineageDirection)}
          className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="BOTH">上下游</option>
          <option value="UPSTREAM">仅上游</option>
          <option value="DOWNSTREAM">仅下游</option>
        </select>
      </div>

      {/* Canvas + Sidebar */}
      <div className="flex flex-1 min-h-0 rounded-xl overflow-hidden border border-gray-200">
        <div className="flex-1">
          <LineageGraph
            flowGraph={flowGraph}
            loading={loading}
            error={error}
            onNodeClick={setSelectedNode}
          />
        </div>
        <LineageSidebar node={selectedNode} onClose={() => setSelectedNode(null)} />
      </div>
    </div>
  )
}
