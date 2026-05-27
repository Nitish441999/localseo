"use client"

import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  icon: LucideIcon
  iconColor?: string
}

export function StatsCard({ title, value, change, changeType, icon: Icon, iconColor = 'text-primary' }: StatsCardProps) {
  return (
    <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn('w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center', iconColor)}>
            <Icon className="w-5 h-5" />
          </div>
          <div className={cn(
            'flex items-center gap-1 text-sm',
            changeType === 'positive' ? 'text-green-400' : 'text-red-400'
          )}>
            {changeType === 'positive' ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {change}
          </div>
        </div>
        <div className="text-3xl font-bold text-foreground mb-1">{value}</div>
        <div className="text-sm text-muted-foreground">{title}</div>
      </CardContent>
    </Card>
  )
}
