import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function RecentActivity() {
  const items = [
    'Updated profile',
    'Created new project "MVP Launch"',
    'Commented on issue #24'
  ]
  return (
    <Card>
      <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-3">
          {items.map((t, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
              <p className="text-sm text-muted-foreground">{t}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

