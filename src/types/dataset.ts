export interface DatasetEntity {
  urn: string
  type: string
  name: string
  platform: string
  description?: string
  tags?: Tag[]
  owners?: Owner[]
  schema?: SchemaField[]
  status?: 'ACTIVE' | 'DEPRECATED' | 'REMOVED'
  created?: number
  lastModified?: number
  properties?: Record<string, string>
}

export interface Tag {
  urn: string
  name: string
  color?: string
}

export interface Owner {
  urn: string
  name: string
  email?: string
  type?: string
}

export interface SchemaField {
  fieldPath: string
  nativeDataType: string
  description?: string
  nullable?: boolean
}

export interface DatasetSearchResult {
  total: number
  start: number
  count: number
  entities: DatasetEntity[]
}

export interface SearchFilter {
  field: string
  value: string
}

export interface SearchParams {
  query: string
  start: number
  count: number
  filters?: SearchFilter[]
}
