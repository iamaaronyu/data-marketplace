import { Database, GitMerge, Tag, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  disabled?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/marketplace', label: '数据目录', icon: Database },
  { path: '/lineage', label: '全局血缘', icon: GitMerge, disabled: true },
  { path: '/tags', label: '标签管理', icon: Tag, disabled: true },
  { path: '/quality', label: '数据质量', icon: ShieldCheck, disabled: true },
]
