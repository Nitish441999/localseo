"use client"

import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Download, Calendar, BarChart3, TrendingUp, MapPin, Star } from 'lucide-react'

const reports = [
  {
    id: 1,
    name: 'Monthly Performance Report',
    type: 'Performance',
    date: 'May 2026',
    status: 'ready',
  },
  {
    id: 2,
    name: 'Weekly Ranking Summary',
    type: 'Rankings',
    date: 'Week 21',
    status: 'ready',
  },
  {
    id: 3,
    name: 'Review Analytics Report',
    type: 'Reviews',
    date: 'May 2026',
    status: 'ready',
  },
  {
    id: 4,
    name: 'Competitor Analysis',
    type: 'Competitive',
    date: 'Q2 2026',
    status: 'generating',
  },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports</h1>
            <p className="text-muted-foreground mt-1">Generate and download performance reports</p>
          </div>
          <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </FadeUp>

      {/* Report Templates */}
      <FadeUp delay={0.1}>
        <h2 className="text-xl font-semibold text-foreground mb-4">Quick Reports</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: BarChart3, title: 'Performance Overview', desc: 'All metrics at a glance' },
            { icon: MapPin, title: 'Ranking Report', desc: 'Keyword positions & trends' },
            { icon: Star, title: 'Review Summary', desc: 'Reviews & sentiment analysis' },
            { icon: TrendingUp, title: 'Growth Report', desc: 'Month-over-month progress' },
          ].map((template) => (
            <Card key={template.title} className="bg-card/50 border-border/50 hover:border-primary/50 transition-all cursor-pointer">
              <CardContent className="p-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center mb-3">
                  <template.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="font-medium text-foreground">{template.title}</div>
                <div className="text-sm text-muted-foreground">{template.desc}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </FadeUp>

      {/* Generated Reports */}
      <FadeUp delay={0.2}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Generated Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{report.name}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {report.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={report.status === 'generating'}
                  >
                    {report.status === 'generating' ? (
                      'Generating...'
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </>
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </FadeUp>
    </div>
  )
}
