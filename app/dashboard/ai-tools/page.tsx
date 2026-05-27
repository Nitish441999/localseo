"use client"

import { AIToolsGrid } from '@/components/dashboard/ai-tools-grid'
import { FadeUp } from '@/components/animations'

export default function AIToolsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Local SEO Tools</h1>
          <p className="text-muted-foreground mt-1">
            AI-powered tools to optimize your Google Business Profile and dominate local search.
          </p>
        </div>
      </FadeUp>

      {/* Tools Grid */}
      <FadeUp delay={0.1}>
        <AIToolsGrid />
      </FadeUp>

      {/* Usage Stats */}
      <FadeUp delay={0.2}>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: 'AI Review Replies', value: '847', total: '1,000' },
            { label: 'GBP Posts Generated', value: '156', total: '500' },
            { label: 'Rank Checks Used', value: '4,230', total: '5,000' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-card/50 border border-border/50">
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-foreground mb-2">
                {stat.value} <span className="text-sm font-normal text-muted-foreground">/ {stat.total}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-purple-400 rounded-full"
                  style={{ width: `${(parseInt(stat.value.replace(',', '')) / parseInt(stat.total.replace(',', ''))) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </div>
  )
}
