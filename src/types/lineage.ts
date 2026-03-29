export type LineageDirection = 'UPSTREAM' | 'DOWNSTREAM' | 'BOTH'

export interface LineageEntity {
  urn: string
  type: string
  name: string
  platform: string
}

export interface LineageEdge {
  upstreamUrn: string
  downstreamUrn: string
  type: string
}

export interface LineageGraph {
  rootUrn: string
  entities: Record<string, LineageEntity>
  edges: LineageEdge[]
}

// React Flow compatible types
export interface LineageNodeData extends Record<string, unknown> {
  urn: string
  name: string
  platform: string
  type: string
  isRoot?: boolean
}

export interface FlowGraph {
  nodes: import('@xyflow/react').Node<LineageNodeData>[]
  edges: import('@xyflow/react').Edge[]
}
