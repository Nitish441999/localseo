"use client"

import { AnalyticsChart, ModelUsageChart } from '@/components/dashboard/analytics-chart'
import { StatsCard } from '@/components/dashboard/stats-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FadeUp } from '@/components/animations'
import { Activity, Users, Zap, TrendingUp, Clock, Server } from 'lucide-react'

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track your AI usage and performance metrics in real-time.
          </p>
        </div>
      </FadeUp>

      {/* Stats Cards */}
      <FadeUp delay={0.1}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatsCard
            title="Total Requests"
            value="125,430"
            change="+12.5%"
            changeType="positive"
            icon={Activity}
          />
          <StatsCard
            title="Avg Response Time"
            value="1.2s"
            change="-8.3%"
            changeType="positive"
            icon={Clock}
          />
          <StatsCard
            title="Success Rate"
            value="99.8%"
            change="+0.2%"
            changeType="positive"
            icon={TrendingUp}
          />
          <StatsCard
            title="Active Sessions"
            value="342"
            change="+15.7%"
            changeType="positive"
            icon={Users}
          />
          <StatsCard
            title="API Calls Today"
            value="45,230"
            change="+23.1%"
            changeType="positive"
            icon={Zap}
          />
          <StatsCard
            title="Server Load"
            value="42%"
            change="+5.4%"
            changeType="negative"
            icon={Server}
          />
        </div>
      </FadeUp>

      {/* Charts */}
      <FadeUp delay={0.2}>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AnalyticsChart />
          </div>
          <ModelUsageChart />
        </div>
      </FadeUp>

      {/* Top Endpoints */}
      <FadeUp delay={0.3}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Top API Endpoints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { endpoint: '/api/v1/text/generate', calls: '45,230', latency: '1.2s', success: '99.9%' },
                { endpoint: '/api/v1/image/create', calls: '12,450', latency: '2.8s', success: '99.5%' },
                { endpoint: '/api/v1/chat/completion', calls: '32,100', latency: '0.8s', success: '99.8%' },
                { endpoint: '/api/v1/code/analyze', calls: '8,920', latency: '1.5s', success: '99.7%' },
                { endpoint: '/api/v1/voice/transcribe', calls: '5,670', latency: '3.2s', success: '99.2%' },
              ].map((item, index) => (
                <div key={item.endpoint} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground w-6">{index + 1}.</span>
                    <code className="text-sm text-foreground font-mono">{item.endpoint}</code>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <span className="text-muted-foreground">{item.calls} calls</span>
                    <span className="text-muted-foreground">{item.latency}</span>
                    <span className="text-green-400">{item.success}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </FadeUp>
    </div>
  )
}
