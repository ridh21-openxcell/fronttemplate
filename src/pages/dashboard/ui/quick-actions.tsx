import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function QuickActions({ onAddUser, onExport }: { onAddUser: () => void; onExport: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        <Button variant="outline" onClick={onAddUser}>Add user</Button>
        <Button variant="outline" onClick={onExport}>Export data</Button>
      </CardContent>
    </Card>
  )
}

