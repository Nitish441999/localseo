"use client"

import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, AlertTriangle, CheckCircle, XCircle, RefreshCw, ExternalLink } from 'lucide-react'

const citations = [
  { source: 'Yelp', status: 'correct', name: 'ABC Plumbing', address: '123 Main St, SF, CA 94102', phone: '(415) 555-1234' },
  { source: 'Yellow Pages', status: 'incorrect', name: 'ABC Plumbing Inc', address: '123 Main Street, San Francisco, CA', phone: '(415) 555-1234' },
  { source: 'Facebook', status: 'correct', name: 'ABC Plumbing', address: '123 Main St, SF, CA 94102', phone: '(415) 555-1234' },
  { source: 'BBB', status: 'missing', name: '-', address: '-', phone: '-' },
  { source: 'Apple Maps', status: 'correct', name: 'ABC Plumbing', address: '123 Main St, SF, CA 94102', phone: '(415) 555-1234' },
  { source: 'Foursquare', status: 'incorrect', name: 'ABC Plumbing', address: '123 Main St, SF, CA', phone: '415-555-1234' },
  { source: 'MapQuest', status: 'missing', name: '-', address: '-', phone: '-' },
  { source: 'Hotfrog', status: 'correct', name: 'ABC Plumbing', address: '123 Main St, SF, CA 94102', phone: '(415) 555-1234' },
]

export default function CitationsPage() {
  const correct = citations.filter(c => c.status === 'correct').length
  const incorrect = citations.filter(c => c.status === 'incorrect').length
  const missing = citations.filter(c => c.status === 'missing').length

  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Citation Scanner</h1>
            <p className="text-muted-foreground mt-1">Find and fix NAP inconsistencies across directories</p>
          </div>
          <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
            <RefreshCw className="w-4 h-4 mr-2" />
            Run New Scan
          </Button>
        </div>
      </FadeUp>

      {/* Stats */}
      <FadeUp delay={0.1}>
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold text-foreground">{citations.length}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Citations Found</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-2xl font-bold text-foreground">{correct}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Correct</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <span className="text-2xl font-bold text-foreground">{incorrect}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Inconsistent</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-400" />
                <span className="text-2xl font-bold text-foreground">{missing}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Missing</div>
            </CardContent>
          </Card>
        </div>
      </FadeUp>

      {/* Your NAP */}
      <FadeUp delay={0.2}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Your Business NAP (Reference)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Name</div>
                <div className="font-medium text-foreground">ABC Plumbing</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Address</div>
                <div className="font-medium text-foreground">123 Main St, SF, CA 94102</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Phone</div>
                <div className="font-medium text-foreground">(415) 555-1234</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Citations Table */}
      <FadeUp delay={0.3}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Citation Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Source</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Address</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Phone</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {citations.map((citation, index) => (
                    <tr key={index} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{citation.source}</td>
                      <td className="py-3 px-4">
                        <Badge
                          variant="outline"
                          className={
                            citation.status === 'correct'
                              ? 'bg-green-500/10 text-green-400 border-green-500/30'
                              : citation.status === 'incorrect'
                              ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                              : 'bg-red-500/10 text-red-400 border-red-500/30'
                          }
                        >
                          {citation.status}
                        </Badge>
                      </td>
                      <td className={`py-3 px-4 text-sm ${citation.name !== 'ABC Plumbing' && citation.name !== '-' ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                        {citation.name}
                      </td>
                      <td className={`py-3 px-4 text-sm ${citation.address !== '123 Main St, SF, CA 94102' && citation.address !== '-' ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                        {citation.address}
                      </td>
                      <td className={`py-3 px-4 text-sm ${citation.phone !== '(415) 555-1234' && citation.phone !== '-' ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                        {citation.phone}
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          {citation.status === 'missing' ? 'Add' : 'Fix'}
                        </Button>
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
