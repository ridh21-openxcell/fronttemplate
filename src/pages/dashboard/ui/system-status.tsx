import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function SystemStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Status</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm text-muted-foreground">
        <span>API: Operational</span>
        <span>DB: Operational</span>
        <span>Jobs: Delayed (2m)</span>
      </CardContent>
    </Card>
  )
}

