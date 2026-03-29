import { useState } from 'react'
import { LayoutGrid, List, RefreshCw } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { DatasetGrid } from './DatasetGrid'
import { DatasetTable } from './DatasetTable'
import { Pagination } from '@/components/ui/Pagination'
import { PageLoader } from '@/components/ui/LoadingSpinner'
import { useDatasets } from '@/hooks/useDatasets'
import { useUIStore } from '@/store/uiStore'
import { useDebounce } from '@/hooks/useDebounce'

const PAGE_SIZE = 20

export function MarketplacePage() {
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput, 400)
  const { viewMode, setViewMode } = useUIStore()

  const { datasets, total, page, loading, error, setPage, refresh } = useDatasets({
    query: debouncedSearch || '*',
    pageSize: PAGE_SIZE,
  })

  return (
    <>
      <TopBar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        placeholder="搜索数据集名称、描述..."
      />

      <main className="flex-1 overflow-y-auto p-6">
        {/* Stats & controls */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-bold text-gray-800">数据目录</h1>
            <span className="text-sm text-gray-400">
              {loading ? '加载中...' : `共 ${total} 个数据集`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={refresh}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              title="刷新"
            >
              <RefreshCw size={16} />
            </button>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 transition-colors ${
                  viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-50'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 transition-colors ${
                  viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-50'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Content */}
        {loading ? (
          <PageLoader />
        ) : viewMode === 'grid' ? (
          <DatasetGrid datasets={datasets} />
        ) : (
          <DatasetTable datasets={datasets} />
        )}

        {/* Pagination */}
        {!loading && total > PAGE_SIZE && (
          <div className="mt-6 flex justify-center">
            <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        )}
      </main>
    </>
  )
}
