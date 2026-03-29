import { useState, useEffect } from 'react'
import { getLineage } from '@/api/lineage'
import type { LineageDirection, FlowGraph, LineageNodeData, LineageGraph } from '@/types/lineage'
import type { Node, Edge } from '@xyflow/react'

const NODE_WIDTH = 180
const NODE_HEIGHT = 60
const H_GAP = 100
const V_GAP = 80

/** Assign depth to each node via BFS from root (0 = root, negative = upstream, positive = downstream) */
function assignDepths(graph: LineageGraph): Map<string, number> {
  const depths = new Map<string, number>()
  depths.set(graph.rootUrn, 0)

  // Build adjacency
  const upstreamOf = new Map<string, string[]>()   // urn -> its upstreams
  const downstreamOf = new Map<string, string[]>() // urn -> its downstreams

  for (const edge of graph.edges) {
    if (!upstreamOf.has(edge.downstreamUrn)) upstreamOf.set(edge.downstreamUrn, [])
    upstreamOf.get(edge.downstreamUrn)!.push(edge.upstreamUrn)

    if (!downstreamOf.has(edge.upstreamUrn)) downstreamOf.set(edge.upstreamUrn, [])
    downstreamOf.get(edge.upstreamUrn)!.push(edge.downstreamUrn)
  }

  // BFS upstream (negative depth)
  const queue: string[] = [graph.rootUrn]
  while (queue.length) {
    const urn = queue.shift()!
    const depth = depths.get(urn)!
    for (const up of upstreamOf.get(urn) ?? []) {
      if (!depths.has(up)) {
        depths.set(up, depth - 1)
        queue.push(up)
      }
    }
    for (const down of downstreamOf.get(urn) ?? []) {
      if (!depths.has(down)) {
        depths.set(down, depth + 1)
        queue.push(down)
      }
    }
  }

  return depths
}

function buildFlowGraph(graph: LineageGraph): FlowGraph {
  const nodes: Node<LineageNodeData>[] = []
  const edges: Edge[] = []

  const depths = assignDepths(graph)

  // Group by depth column
  const columns = new Map<number, string[]>()
  for (const [urn, depth] of depths) {
    if (!columns.has(depth)) columns.set(depth, [])
    columns.get(depth)!.push(urn)
  }

  // Render nodes column by column
  for (const [depth, urns] of columns) {
    const x = depth * (NODE_WIDTH + H_GAP)
    const totalH = urns.length * NODE_HEIGHT + (urns.length - 1) * V_GAP
    urns.forEach((urn, i) => {
      const entity = graph.entities[urn]
      if (!entity) return
      nodes.push({
        id: urn,
        type: 'datasetNode',
        position: {
          x,
          y: -totalH / 2 + i * (NODE_HEIGHT + V_GAP),
        },
        data: { ...entity, isRoot: urn === graph.rootUrn },
      })
    })
  }

  // Render edges
  graph.edges.forEach((edge, i) => {
    edges.push({
      id: `edge-${i}`,
      source: edge.upstreamUrn,
      target: edge.downstreamUrn,
      type: 'smoothstep',
      style: { stroke: '#94a3b8', strokeWidth: 1.5 },
      markerEnd: { type: 'arrowclosed' as const, color: '#94a3b8' },
    })
  })

  return { nodes, edges }
}

export function useLineage(urn: string | undefined, direction: LineageDirection = 'BOTH') {
  const [flowGraph, setFlowGraph] = useState<FlowGraph>({ nodes: [], edges: [] })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!urn) return
    let cancelled = false
    setLoading(true)
    setError(null)
    setFlowGraph({ nodes: [], edges: [] })
    getLineage(urn, direction)
      .then((graph) => {
        if (!cancelled) setFlowGraph(buildFlowGraph(graph))
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : '血缘加载失败')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [urn, direction])

  return { flowGraph, loading, error }
}
