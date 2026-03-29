export function encodeUrn(urn: string): string {
  return encodeURIComponent(urn)
}

export function decodeUrn(encoded: string): string {
  return decodeURIComponent(encoded)
}

export function getPlatformFromUrn(urn: string): string {
  const match = urn.match(/urn:li:dataPlatform:([^)]+)/)
  return match ? match[1] : ''
}

export function getNameFromUrn(urn: string): string {
  const match = urn.match(/urn:li:dataset:\(.*?,([^,]+),[^)]+\)/)
  return match ? match[1] : urn
}

export const PLATFORM_COLORS: Record<string, string> = {
  mysql: '#4479A1',
  hive: '#FDB515',
  hdfs: '#66B3FF',
  kafka: '#231F20',
  s3: '#FF9900',
  bigquery: '#4285F4',
  snowflake: '#29B5E8',
  postgres: '#336791',
  redshift: '#8C4FFF',
  default: '#6B7280',
}

export function getPlatformColor(platform: string): string {
  return PLATFORM_COLORS[platform.toLowerCase()] || PLATFORM_COLORS.default
}
