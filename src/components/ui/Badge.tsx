interface BadgeProps {
  label: string
  color?: string
  variant?: 'default' | 'success' | 'warning' | 'error'
}

const VARIANT_CLASSES: Record<string, string> = {
  default: 'bg-gray-100 text-gray-700',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700',
  error: 'bg-red-100 text-red-700',
}

export function Badge({ label, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${VARIANT_CLASSES[variant]}`}>
      {label}
    </span>
  )
}

export function StatusBadge({ status }: { status?: string }) {
  const map: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
    ACTIVE: { label: '活跃', variant: 'success' },
    DEPRECATED: { label: '已废弃', variant: 'warning' },
    REMOVED: { label: '已删除', variant: 'error' },
  }
  const cfg = map[status || 'ACTIVE'] || map.ACTIVE
  return <Badge label={cfg.label} variant={cfg.variant} />
}
