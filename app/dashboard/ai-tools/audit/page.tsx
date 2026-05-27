"use client"

import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { FileSearch, CheckCircle, AlertTriangle, XCircle, RefreshCw, ArrowRight } from 'lucide-react'

const auditItems = [
  { category: 'GBP Profile', items: [
    { name: 'Business name optimized', status: 'pass', impact: 'High' },
    { name: 'Complete business description', status: 'pass', impact: 'High' },
    { name: 'Primary category set', status: 'pass', impact: 'High' },
    { name: 'Secondary categories added', status: 'warning', impact: 'Medium', note: 'Only 1 of 5 recommended' },
    { name: 'Business hours complete', status: 'pass', impact: 'Medium' },
    { name: 'Phone number verified', status: 'pass', impact: 'High' },
  ]},
  { category: 'Visual Content', items: [
    { name: 'Logo uploaded', status: 'pass', impact: 'Medium' },
    { name: 'Cover photo added', status: 'pass', impact: 'Medium' },
    { name: 'Interior photos (5+)', status: 'warning', impact: 'Medium', note: 'Only 3 photos' },
    { name: 'Team photos', status: 'fail', impact: 'Low', note: 'No team photos' },
    { name: 'Service photos', status: 'pass', impact: 'Medium' },
  ]},
  { category: 'Engagement', items: [
    { name: 'Recent posts (last 7 days)', status: 'pass', impact: 'Medium' },
    { name: 'Review response rate >90%', status: 'pass', impact: 'High' },
    { name: 'Q&A section populated', status: 'warning', impact: 'Medium', note: '2 questions unanswered' },
    { name: 'Products/Services listed', status: 'pass', impact: 'Medium' },
  ]},
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'pass': return <CheckCircle className="w-4 h-4 text-green-400" />
    case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />
    case 'fail': return <XCircle className="w-4 h-4 text-red-400" />
    default: return null
  }
}

export default function AuditPage() {
  const allItems = auditItems.flatMap(cat => cat.items)
  const passCount = allItems.filter(i => i.status === 'pass').length
  const score = Math.round((passCount / allItems.length) * 100)

  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Local SEO Audit</h1>
            <p className="text-muted-foreground mt-1">Comprehensive analysis of your local SEO health</p>
          </div>
          <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
            <RefreshCw className="w-4 h-4 mr-2" />
            Run New Audit
          </Button>
        </div>
      </FadeUp>

      {/* Score Card */}
      <FadeUp delay={0.1}>
        <Card className="bg-gradient-to-br from-primary/20 to-purple-500/20 border-primary/30">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-2">Overall SEO Score</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-foreground">{score}</span>
                  <span className="text-2xl text-muted-foreground">/100</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {score >= 90 ? 'Excellent! Your profile is well optimized.' :
                   score >= 70 ? 'Good, but there is room for improvement.' :
                   'Needs attention. Several optimizations recommended.'}
                </p>
              </div>
              <div className="flex-1 max-w-md">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400">{passCount} Passed</span>
                    <span className="text-yellow-400">{allItems.filter(i => i.status === 'warning').length} Warnings</span>
                    <span className="text-red-400">{allItems.filter(i => i.status === 'fail').length} Issues</span>
                  </div>
                  <Progress value={score} className="h-3" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Audit Results */}
      {auditItems.map((category, catIndex) => (
        <FadeUp key={category.category} delay={0.2 + catIndex * 0.1}>
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <FileSearch className="w-5 h-5 text-primary" />
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {getStatusIcon(item.status)}
                      <div>
                        <div className="font-medium text-foreground">{item.name}</div>
                        {item.note && (
                          <div className="text-sm text-muted-foreground">{item.note}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="text-xs">
                        {item.impact} Impact
                      </Badge>
                      {item.status !== 'pass' && (
                        <Button variant="ghost" size="sm" className="text-primary">
                          Fix <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeUp>
      ))}
    </div>
  )
}
