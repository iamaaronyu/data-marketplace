import { useCallback, useEffect } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  type Node,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { DatasetNode } from './nodes/DatasetNode'
import type { FlowGraph, LineageNodeData } from '@/types/lineage'
import { PageLoader } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { GitMerge } from 'lucide-react'

const NODE_TYPES: NodeTypes = {
  datasetNode: DatasetNode,
}

interface LineageGraphProps {
  flowGraph: FlowGraph
  loading: boolean
  error: string | null
  onNodeClick?: (nodeData: LineageNodeData) => void
}

function FlowCanvas({ flowGraph, loading, error, onNodeClick }: LineageGraphProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(flowGraph.nodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(flowGraph.edges)
  const { fitView } = useReactFlow()

  // Sync when flowGraph changes (direction switch or new URN)
  useEffect(() => {
    setNodes(flowGraph.nodes)
    setEdges(flowGraph.edges)
    if (flowGraph.nodes.length > 0) {
      setTimeout(() => fitView({ padding: 0.3, duration: 300 }), 50)
    }
  }, [flowGraph, setNodes, setEdges, fitView])

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      onNodeClick?.(node.data as LineageNodeData)
    },
    [onNodeClick]
  )

  if (loading) return <PageLoader />
  if (error) return <EmptyState title="血缘加载失败" description={error} icon={<GitMerge size={48} />} />
  if (nodes.length === 0) return (
    <EmptyState title="暂无血缘关系" description="该数据集暂无上下游血缘数据" icon={<GitMerge size={48} />} />
  )

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={NODE_TYPES}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={handleNodeClick}
      fitView
      fitViewOptions={{ padding: 0.3 }}
      minZoom={0.2}
      maxZoom={2}
    >
      <Background color="#e5e7eb" gap={20} />
      <Controls />
      <MiniMap
        nodeColor={(node) => ((node.data as LineageNodeData).isRoot ? '#3b82f6' : '#94a3b8')}
        maskColor="rgba(255,255,255,0.7)"
      />
    </ReactFlow>
  )
}

export function LineageGraph(props: LineageGraphProps) {
  return (
    <ReactFlowProvider>
      <FlowCanvas {...props} />
    </ReactFlowProvider>
  )
}
