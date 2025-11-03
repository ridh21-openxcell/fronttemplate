import * as React from 'react'
import { Button } from '@/components/ui/button'

export function DashboardHeader({
  searchQuery,
  onSearchChange,
  onRefresh,
  onExport,
  isRefreshing
}: {
  searchQuery: string
  onSearchChange: (v: string) => void
  onRefresh: () => void
  onExport: () => void
  isRefreshing: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b px-3 py-3 sm:px-4">
      <input
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search users, reports, …"
        className="h-9 w-full max-w-sm rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
      />
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onRefresh} disabled={isRefreshing}>
          {isRefreshing ? 'Refreshing…' : 'Refresh'}
        </Button>
        <Button size="sm" onClick={onExport}>Export</Button>
      </div>
    </div>
  )
}

