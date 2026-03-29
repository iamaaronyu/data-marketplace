import { gmsClient } from './client'
import type { DatasetEntity, DatasetSearchResult, SearchParams, SchemaField } from '@/types/dataset'

// --- GMS response types ---
interface GmsSearchResponse {
  value: {
    numEntities: number
    start: number
    count: number
    entities: Array<{
      score: number
      entity: string  // URN string only
    }>
  }
}

interface GmsAspect {
  [aspectType: string]: Record<string, unknown>
}

interface GmsSnapshot {
  urn: string
  aspects: GmsAspect[]
}

interface GmsEntityResponse {
  value: {
    'com.linkedin.metadata.snapshot.DatasetSnapshot': GmsSnapshot
  }
}

// --- Helpers ---
function parsePlatform(urn: string): string {
  const match = urn.match(/urn:li:dataPlatform:([^)]+)/)
  return match ? match[1] : urn
}

function parseDatasetName(urn: string): string {
  // urn:li:dataset:(urn:li:dataPlatform:hive,tableName,PROD)
  const match = urn.match(/urn:li:dataset:\([^,]+,([^,]+),[^)]+\)/)
  return match ? match[1] : urn
}

function getAspect<T>(aspects: GmsAspect[], key: string): T | null {
  for (const aspect of aspects) {
    if (key in aspect) return aspect[key] as T
    // partial match (e.g. 'DatasetProperties' matches 'com.linkedin.dataset.DatasetProperties')
    const fullKey = Object.keys(aspect).find((k) => k.endsWith(key))
    if (fullKey) return aspect[fullKey] as T
  }
  return null
}

function transformSnapshot(snapshot: GmsSnapshot): DatasetEntity {
  const urn = snapshot.urn
  const aspects = snapshot.aspects || []

  const props = getAspect<{ name?: string; description?: string; customProperties?: Record<string, string> }>(
    aspects, 'DatasetProperties'
  )
  const ownershipAspect = getAspect<{ owners?: Array<{ owner: string; type: string }> }>(
    aspects, 'Ownership'
  )
  const tagsAspect = getAspect<{ tags?: Array<{ tag: string }> }>(
    aspects, 'GlobalTags'
  )
  const statusAspect = getAspect<{ removed?: boolean }>(
    aspects, 'Status'
  )
  const schemaAspect = getAspect<{
    fields?: Array<{ fieldPath: string; nativeDataType: string; description?: string; nullable?: boolean }>
  }>(aspects, 'SchemaMetadata')

  const platformMatch = urn.match(/urn:li:dataset:\((urn:li:dataPlatform:[^,]+)/)
  const platformUrn = platformMatch ? platformMatch[1] : ''

  return {
    urn,
    type: 'DATASET',
    name: props?.name ?? parseDatasetName(urn),
    platform: parsePlatform(platformUrn),
    description: props?.description,
    owners: (ownershipAspect?.owners ?? []).map((o) => ({
      urn: o.owner,
      name: o.owner.split(':').pop() ?? o.owner,
      type: o.type,
    })),
    tags: (tagsAspect?.tags ?? []).map((t) => ({
      urn: t.tag,
      name: t.tag.split(':').pop() ?? t.tag,
    })),
    status: statusAspect?.removed ? 'REMOVED' : 'ACTIVE',
    schema: (schemaAspect?.fields ?? []).map((f): SchemaField => ({
      fieldPath: f.fieldPath,
      nativeDataType: f.nativeDataType,
      description: f.description,
      nullable: f.nullable,
    })),
    properties: props?.customProperties,
  }
}

// --- Public API ---

export async function searchDatasets(params: SearchParams): Promise<DatasetSearchResult> {
  const body = {
    input: params.query || '*',
    entity: 'dataset',
    start: params.start,
    count: params.count,
    filters: (params.filters ?? []).map((f) => ({ field: f.field, value: f.value })),
  }

  const response = await gmsClient.post<GmsSearchResponse>('/entities?action=search', body)
  const value = response.value
  const urns = (value.entities ?? []).map((e) => e.entity)

  // Fetch entity details in parallel (batched to avoid overloading)
  const entities = await Promise.all(urns.map(getDatasetDetail))

  return {
    total: value.numEntities,
    start: value.start ?? params.start,
    count: value.count ?? params.count,
    entities,
  }
}

export async function getDatasetDetail(urn: string): Promise<DatasetEntity> {
  const encoded = encodeURIComponent(urn)
  const response = await gmsClient.get<GmsEntityResponse>(`/entities/${encoded}`)
  const snapshot = response.value['com.linkedin.metadata.snapshot.DatasetSnapshot']
  return transformSnapshot(snapshot)
}
