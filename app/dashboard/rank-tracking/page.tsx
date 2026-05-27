"use client"

import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { MapPin, TrendingUp, TrendingDown, Minus, Search, Download, RefreshCw } from 'lucide-react'

const keywords = [
  { keyword: 'plumber near me', position: 1, change: 2, searches: '12.1K', trend: 'up' },
  { keyword: 'emergency plumber', position: 2, change: 1, searches: '8.2K', trend: 'up' },
  { keyword: '24 hour plumber', position: 3, change: 0, searches: '5.4K', trend: 'same' },
  { keyword: 'pipe repair service', position: 4, change: -1, searches: '3.2K', trend: 'down' },
  { keyword: 'drain cleaning', position: 5, change: 3, searches: '4.8K', trend: 'up' },
  { keyword: 'water heater repair', position: 6, change: 2, searches: '2.9K', trend: 'up' },
  { keyword: 'clogged toilet', position: 8, change: -2, searches: '6.1K', trend: 'down' },
  { keyword: 'plumbing contractor', position: 3, change: 1, searches: '1.8K', trend: 'up' },
]

export default function RankTrackingPage() {
  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Rank Tracking</h1>
            <p className="text-muted-foreground mt-1">Monitor your Google Maps keyword rankings</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
              Add Keywords
            </Button>
          </div>
        </div>
      </FadeUp>

      {/* Stats */}
      <FadeUp delay={0.1}>
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Avg. Position</div>
              <div className="text-2xl font-bold text-foreground">#3.4</div>
              <div className="text-xs text-green-400">+1.2 from last week</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Top 3 Rankings</div>
              <div className="text-2xl font-bold text-foreground">5</div>
              <div className="text-xs text-green-400">+2 keywords</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Keywords Tracked</div>
              <div className="text-2xl font-bold text-foreground">8</div>
              <div className="text-xs text-muted-foreground">of 50 available</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Search Volume</div>
              <div className="text-2xl font-bold text-foreground">44.5K</div>
              <div className="text-xs text-muted-foreground">monthly searches</div>
            </CardContent>
          </Card>
        </div>
      </FadeUp>

      {/* Search */}
      <FadeUp delay={0.2}>
        <div className="flex gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search keywords..." className="pl-10" />
          </div>
        </div>
      </FadeUp>

      {/* Keywords Table */}
      <FadeUp delay={0.3}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Tracked Keywords</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Keyword</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Position</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Change</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Monthly Searches</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {keywords.map((kw, index) => (
                    <tr key={index} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-sm text-foreground">{kw.keyword}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                          #{kw.position}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          {kw.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
                          {kw.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
                          {kw.trend === 'same' && <Minus className="w-4 h-4 text-muted-foreground" />}
                          <span className={
                            kw.trend === 'up' ? 'text-green-400' : 
                            kw.trend === 'down' ? 'text-red-400' : 'text-muted-foreground'
                          }>
                            {kw.change > 0 ? `+${kw.change}` : kw.change === 0 ? '-' : kw.change}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{kw.searches}</td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">View History</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </FadeUp>
    </div>
  )
}
