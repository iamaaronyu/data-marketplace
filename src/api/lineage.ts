import { gmsClient } from './client'
import type { LineageDirection, LineageGraph, LineageEntity } from '@/types/lineage'

interface RelationshipsResponse {
  start: number
  count: number
  total: number
  relationships: Array<{ type: string; entity: string }>
}

function parsePlatform(urn: string): string {
  const match = urn.match(/urn:li:dataPlatform:([^)]+)/)
  return match ? match[1] : 'unknown'
}

function parseDatasetName(urn: string): string {
  const match = urn.match(/urn:li:dataset:\([^,]+,([^,]+),[^)]+\)/)
  return match ? match[1] : urn
}

function urnToEntity(urn: string): LineageEntity {
  const platformMatch = urn.match(/urn:li:dataset:\((urn:li:dataPlatform:[^,]+)/)
  const platformUrn = platformMatch ? platformMatch[1] : ''
  return {
    urn,
    type: 'DATASET',
    name: parseDatasetName(urn),
    platform: parsePlatform(platformUrn),
  }
}

async function fetchRelated(urn: string, direction: 'INCOMING' | 'OUTGOING'): Promise<string[]> {
  const encoded = encodeURIComponent(urn)
  const res = await gmsClient.get<RelationshipsResponse>(
    `/relationships?urn=${encoded}&direction=${direction}&types=DownstreamOf`
  )
  return res.relationships.map((r) => r.entity)
}

export async function getLineage(
  rootUrn: string,
  direction: LineageDirection = 'BOTH',
  maxHops = 3
): Promise<LineageGraph> {
  const entities: Record<string, LineageEntity> = {}
  const edges: LineageGraph['edges'] = []
  const visited = new Set<string>()

  entities[rootUrn] = urnToEntity(rootUrn)

  // BFS traversal
  const queue: Array<{ urn: string; depth: number }> = [{ urn: rootUrn, depth: 0 }]
  visited.add(rootUrn)

  while (queue.length > 0) {
    const item = queue.shift()
    if (!item || item.depth >= maxHops) continue
    const { urn, depth } = item

    const tasks: Promise<void>[] = []

    // Upstreams: OUTGOING DownstreamOf means "this is downstream of those"
    if (direction === 'UPSTREAM' || direction === 'BOTH') {
      tasks.push(
        fetchRelated(urn, 'OUTGOING').then((upstreamUrns) => {
          for (const upUrn of upstreamUrns) {
            if (!entities[upUrn]) entities[upUrn] = urnToEntity(upUrn)
            const exists = edges.some((e) => e.upstreamUrn === upUrn && e.downstreamUrn === urn)
            if (!exists) edges.push({ upstreamUrn: upUrn, downstreamUrn: urn, type: 'TRANSFORMED' })
            if (!visited.has(upUrn)) {
              visited.add(upUrn)
              queue.push({ urn: upUrn, depth: depth + 1 })
            }
          }
        })
      )
    }

    // Downstreams: INCOMING DownstreamOf means "those are downstream of this"
    if (direction === 'DOWNSTREAM' || direction === 'BOTH') {
      tasks.push(
        fetchRelated(urn, 'INCOMING').then((downstreamUrns) => {
          for (const downUrn of downstreamUrns) {
            if (!entities[downUrn]) entities[downUrn] = urnToEntity(downUrn)
            const exists = edges.some((e) => e.upstreamUrn === urn && e.downstreamUrn === downUrn)
            if (!exists) edges.push({ upstreamUrn: urn, downstreamUrn: downUrn, type: 'TRANSFORMED' })
            if (!visited.has(downUrn)) {
              visited.add(downUrn)
              queue.push({ urn: downUrn, depth: depth + 1 })
            }
          }
        })
      )
    }

    await Promise.all(tasks)
  }

  return { rootUrn, entities, edges }
}
