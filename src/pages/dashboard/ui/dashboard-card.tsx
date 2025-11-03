import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'

type Stat = {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  icon: React.ComponentType<{ className?: string }>
  color: string
  bgColor: string
}

export function DashboardCard({ stat, index }: { stat: Stat; index: number }) {
  const Icon = stat.icon
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">{stat.title}</p>
            <p className="mt-1 text-2xl font-semibold">{stat.value}</p>
            <p className={`mt-2 text-xs ${stat.changeType === 'positive' ? 'text-emerald-500' : 'text-red-500'}`}>{stat.change}</p>
          </div>
          <div className={`rounded-full ${stat.bgColor} p-3`}>
            <Icon className={`h-5 w-5 ${stat.color}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

