import { Search } from 'lucide-react'

interface TopBarProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  placeholder?: string
}

export function TopBar({ searchValue, onSearchChange, placeholder = '搜索数据集...' }: TopBarProps) {
  return (
    <header className="flex items-center h-14 px-6 bg-white border-b border-gray-200 gap-4">
      {onSearchChange && (
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      )}
      <div className="ml-auto flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium">
          U
        </div>
      </div>
    </header>
  )
}
