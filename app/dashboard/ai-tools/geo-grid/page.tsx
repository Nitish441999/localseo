"use client"

import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Grid3X3, MapPin, RefreshCw, Settings2 } from 'lucide-react'

// Simulated geo grid data
const gridData = [
  [1, 1, 2, 3, 4, 5, 6],
  [1, 1, 1, 2, 3, 4, 5],
  [2, 1, 1, 1, 2, 3, 4],
  [3, 2, 1, 1, 1, 2, 3],
  [4, 3, 2, 1, 1, 2, 3],
  [5, 4, 3, 2, 2, 3, 4],
  [6, 5, 4, 3, 3, 4, 5],
]

const getColor = (position: number) => {
  if (position === 1) return 'bg-green-500'
  if (position <= 3) return 'bg-green-400'
  if (position <= 5) return 'bg-yellow-400'
  if (position <= 7) return 'bg-orange-400'
  return 'bg-red-400'
}

export default function GeoGridPage() {
  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Geo Grid Heatmap</h1>
            <p className="text-muted-foreground mt-1">Visualize your rankings across different locations</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Settings2 className="w-4 h-4 mr-2" />
              Configure
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Grid
            </Button>
          </div>
        </div>
      </FadeUp>

      {/* Search Settings */}
      <FadeUp delay={0.1}>
        <Card className="bg-card/50 border-border/50">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium text-foreground mb-2 block">Keyword</label>
                <Input defaultValue="plumber near me" />
              </div>
              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium text-foreground mb-2 block">Location Center</label>
                <Input defaultValue="San Francisco, CA" />
              </div>
              <div className="w-32">
                <label className="text-sm font-medium text-foreground mb-2 block">Grid Size</label>
                <Input defaultValue="7x7" />
              </div>
              <div className="w-32">
                <label className="text-sm font-medium text-foreground mb-2 block">Radius</label>
                <Input defaultValue="5 mi" />
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Grid Visualization */}
      <FadeUp delay={0.2}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Grid3X3 className="w-5 h-5 text-primary" />
              Ranking Heatmap - &ldquo;plumber near me&rdquo;
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Grid */}
              <div className="flex-1">
                <div className="relative aspect-square max-w-md mx-auto">
                  {/* Center marker */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  {/* Grid cells */}
                  <div className="grid grid-cols-7 gap-1 h-full">
                    {gridData.flat().map((position, index) => (
                      <div
                        key={index}
                        className={`${getColor(position)} rounded-lg flex items-center justify-center text-white font-bold text-sm transition-all hover:scale-105 cursor-pointer`}
                        title={`Position #${position}`}
                      >
                        {position}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Legend & Stats */}
              <div className="lg:w-64 space-y-6">
                <div>
                  <h4 className="font-medium text-foreground mb-3">Legend</h4>
                  <div className="space-y-2">
                    {[
                      { range: '#1', color: 'bg-green-500' },
                      { range: '#2-3', color: 'bg-green-400' },
                      { range: '#4-5', color: 'bg-yellow-400' },
                      { range: '#6-7', color: 'bg-orange-400' },
                      { range: '#8+', color: 'bg-red-400' },
                    ].map((item) => (
                      <div key={item.range} className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded ${item.color}`} />
                        <span className="text-sm text-muted-foreground">Position {item.range}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-3">Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Avg. Position</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-400">#2.7</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Top 3 Coverage</span>
                      <span className="text-sm font-medium text-foreground">67%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Points Scanned</span>
                      <span className="text-sm font-medium text-foreground">49</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Last Updated</span>
                      <span className="text-sm font-medium text-foreground">2h ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeUp>
    </div>
  )
}
