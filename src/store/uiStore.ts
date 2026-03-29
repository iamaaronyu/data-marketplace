import { create } from 'zustand'

type ViewMode = 'grid' | 'table'

interface UIStore {
  sidebarCollapsed: boolean
  viewMode: ViewMode
  toggleSidebar: () => void
  setViewMode: (mode: ViewMode) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarCollapsed: false,
  viewMode: 'grid',
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setViewMode: (mode) => set({ viewMode: mode }),
}))
