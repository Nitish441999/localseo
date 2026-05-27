"use client"

import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Building2, MapPin, Star, Activity, Plus, Search, MoreVertical, ExternalLink } from 'lucide-react'

const locations = [
  {
    id: 1,
    name: 'Main Street Location',
    address: '123 Main St, San Francisco, CA 94102',
    rating: 4.9,
    reviews: 87,
    gbpScore: 96,
    avgRanking: 2.1,
    status: 'verified',
  },
  {
    id: 2,
    name: 'Downtown Branch',
    address: '456 Market St, San Francisco, CA 94103',
    rating: 4.7,
    reviews: 54,
    gbpScore: 89,
    avgRanking: 3.4,
    status: 'verified',
  },
  {
    id: 3,
    name: 'Mission District',
    address: '789 Valencia St, San Francisco, CA 94110',
    rating: 4.8,
    reviews: 42,
    gbpScore: 92,
    avgRanking: 2.8,
    status: 'verified',
  },
  {
    id: 4,
    name: 'Oakland Office',
    address: '321 Broadway, Oakland, CA 94607',
    rating: 4.6,
    reviews: 28,
    gbpScore: 78,
    avgRanking: 5.2,
    status: 'pending',
  },
]

export default function LocationsPage() {
  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Locations</h1>
            <p className="text-muted-foreground mt-1">Manage your business locations and Google Business Profiles</p>
          </div>
          <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
            <Plus className="w-4 h-4 mr-2" />
            Add Location
          </Button>
        </div>
      </FadeUp>

      {/* Stats */}
      <FadeUp delay={0.1}>
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-foreground">4</div>
              <div className="text-sm text-muted-foreground">Total Locations</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-foreground">211</div>
              <div className="text-sm text-muted-foreground">Total Reviews</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-2xl font-bold text-foreground">4.75</span>
              </div>
              <div className="text-sm text-muted-foreground">Avg. Rating</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-foreground">#3.4</div>
              <div className="text-sm text-muted-foreground">Avg. Position</div>
            </CardContent>
          </Card>
        </div>
      </FadeUp>

      {/* Search */}
      <FadeUp delay={0.2}>
        <div className="flex gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search locations..." className="pl-10" />
          </div>
        </div>
      </FadeUp>

      {/* Locations Grid */}
      <FadeUp delay={0.3}>
        <div className="grid md:grid-cols-2 gap-4">
          {locations.map((location) => (
            <Card key={location.id} className="bg-card/50 border-border/50 hover:border-primary/50 transition-all">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg text-foreground">{location.name}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate max-w-[200px]">{location.address}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="outline" 
                    className={location.status === 'verified' 
                      ? 'bg-green-500/10 text-green-400 border-green-500/30' 
                      : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                    }
                  >
                    {location.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-foreground">{location.rating}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{location.reviews}</div>
                    <div className="text-xs text-muted-foreground">Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{location.gbpScore}%</div>
                    <div className="text-xs text-muted-foreground">GBP Score</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">#{location.avgRanking}</div>
                    <div className="text-xs text-muted-foreground">Avg. Rank</div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Activity className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open GBP
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </FadeUp>
    </div>
  )
}
