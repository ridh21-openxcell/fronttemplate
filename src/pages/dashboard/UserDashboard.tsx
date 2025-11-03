import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bell, CheckCircle2, FolderKanban, HardDrive } from 'lucide-react'

const UserDashboard: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="relative overflow-hidden rounded-xl border bg-gradient-to-br from-background to-background/60 p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
        <h1 className="text-2xl font-semibold">Welcome back 👋</h1>
        <p className="text-muted-foreground">Here’s what’s happening with your workspace today.</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="group hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-muted-foreground">Tasks</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">12</p></CardContent>
        </Card>
        <Card className="group hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-muted-foreground">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">3</p></CardContent>
        </Card>
        <Card className="group hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-muted-foreground">Projects</CardTitle>
            <FolderKanban className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">5</p></CardContent>
        </Card>
        <Card className="group hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-muted-foreground">Storage</CardTitle>
            <HardDrive className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">72%</p></CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                'Updated profile',
                'Created new project "MVP Launch"',
                'Commented on issue #24'
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                  <p className="text-sm text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-2 text-sm">
              <button className="rounded-md border px-3 py-2 text-left hover:bg-accent hover:text-accent-foreground">Create new task</button>
              <button className="rounded-md border px-3 py-2 text-left hover:bg-accent hover:text-accent-foreground">Invite teammate</button>
              <button className="rounded-md border px-3 py-2 text-left hover:bg-accent hover:text-accent-foreground">Upload files</button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default UserDashboard

