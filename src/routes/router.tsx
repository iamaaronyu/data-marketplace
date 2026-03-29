import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { MarketplacePage } from '@/pages/MarketplacePage'
import { DatasetDetailPage } from '@/pages/DatasetDetailPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/marketplace" replace /> },
      { path: 'marketplace', element: <MarketplacePage /> },
      { path: 'dataset/:urn', element: <DatasetDetailPage /> },
    ],
  },
])
