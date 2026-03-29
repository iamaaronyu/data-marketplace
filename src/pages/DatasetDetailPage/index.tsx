import { Suspense, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { StatusBadge } from '@/components/ui/Badge'
import { PageLoader } from '@/components/ui/LoadingSpinner'
import { useDatasetDetail } from '@/hooks/useDatasetDetail'
import { getPlatformColor, decodeUrn } from '@/utils/urn'
import { DATASET_TABS } from './tabRegistry'

export function DatasetDetailPage() {
  const { urn: encodedUrn } = useParams<{ urn: string }>()
  const urn = encodedUrn ? decodeUrn(encodedUrn) : ''
  const { dataset, loading, error } = useDatasetDetail(urn)
  const [activeTab, setActiveTab] = useState('lineage')

  const color = dataset ? getPlatformColor(dataset.platform) : '#6b7280'

  return (
    <>
      <TopBar />

      <main className="flex-1 overflow-y-auto p-6 flex flex-col">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-gray-400 mb-4">
          <Link to="/marketplace" className="hover:text-blue-600 transition-colors">数据目录</Link>
          <ChevronRight size={14} />
          <span className="text-gray-600 font-medium">{dataset?.name || '...'}</span>
        </nav>

        {/* Header */}
        {loading ? (
          <PageLoader />
        ) : error ? (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">{error}</div>
        ) : dataset ? (
          <>
            <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: color }} />
                  <div>
                    <h1 className="text-xl font-bold text-gray-800">{dataset.name}</h1>
                    <p className="text-sm text-gray-400 mt-0.5">{dataset.platform} · {dataset.urn}</p>
                  </div>
                </div>
                <StatusBadge status={dataset.status} />
              </div>
              {dataset.description && (
                <p className="text-sm text-gray-500 mt-3 ml-6">{dataset.description}</p>
              )}
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-5 flex-shrink-0">
              <div className="flex gap-0">
                {DATASET_TABS.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.key
                          ? 'border-blue-600 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
                      }`}
                    >
                      <Icon size={15} />
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Tab content */}
            <div className="flex-1 min-h-0">
              <Suspense fallback={<PageLoader />}>
                {DATASET_TABS.map((tab) => {
                  const Component = tab.component
                  if (tab.key !== activeTab) return null
                  // Pass appropriate props based on tab type
                  const props =
                    tab.key === 'lineage' ? { urn } : { dataset }
                  return <Component key={tab.key} {...(props as Record<string, unknown>)} />
                })}
              </Suspense>
            </div>
          </>
        ) : null}
      </main>
    </>
  )
}
