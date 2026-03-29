import { lazy } from 'react'
import type { LucideIcon } from 'lucide-react'
import { FileText, GitMerge, Settings } from 'lucide-react'

export interface TabDefinition {
  key: string
  label: string
  icon: LucideIcon
  component: ReturnType<typeof lazy>
}

export const DATASET_TABS: TabDefinition[] = [
  {
    key: 'overview',
    label: '概览',
    icon: FileText,
    component: lazy(() => import('./OverviewTab').then((m) => ({ default: m.OverviewTab }))),
  },
  {
    key: 'lineage',
    label: '血缘图',
    icon: GitMerge,
    component: lazy(() => import('./LineageTab').then((m) => ({ default: m.LineageTab }))),
  },
  {
    key: 'properties',
    label: '属性',
    icon: Settings,
    component: lazy(() => import('./PropertiesTab').then((m) => ({ default: m.PropertiesTab }))),
  },
]
