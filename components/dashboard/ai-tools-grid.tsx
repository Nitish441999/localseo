"use client"

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, MessageSquare, FileText, Grid3X3, Search, FileSearch, Bot } from 'lucide-react'
import { HoverScale } from '@/components/animations'

const tools = [
  {
    icon: MessageSquare,
    title: 'AI Review Reply',
    description: 'Auto-respond to Google reviews',
    href: '/dashboard/ai-tools/review-reply',
    gradient: 'from-primary to-purple-400',
  },
  {
    icon: FileText,
    title: 'AI Content Generator',
    description: 'Create GBP posts & local content',
    href: '/dashboard/ai-tools/content',
    gradient: 'from-purple-400 to-pink-400',
  },
  {
    icon: Grid3X3,
    title: 'Geo Grid Heatmap',
    description: 'Visualize ranking positions',
    href: '/dashboard/ai-tools/geo-grid',
    gradient: 'from-pink-400 to-orange-400',
  },
  {
    icon: Search,
    title: 'Citation Scanner',
    description: 'Find NAP inconsistencies',
    href: '/dashboard/ai-tools/citations',
    gradient: 'from-orange-400 to-yellow-400',
  },
  {
    icon: FileSearch,
    title: 'Local SEO Audit',
    description: 'Analyze & fix SEO issues',
    href: '/dashboard/ai-tools/audit',
    gradient: 'from-yellow-400 to-green-400',
  },
  {
    icon: Bot,
    title: 'AI Visibility Tracker',
    description: 'Track AI search presence',
    href: '/dashboard/ai-tools/ai-visibility',
    gradient: 'from-green-400 to-cyan-400',
  },
]

export function AIToolsGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {tools.map((tool) => (
        <HoverScale key={tool.title}>
          <Link href={tool.href}>
            <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all h-full group">
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-4`}>
                  <tool.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{tool.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
                <Button variant="ghost" className="text-primary hover:text-primary/80 p-0 h-auto group-hover:translate-x-1 transition-transform">
                  Open tool <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        </HoverScale>
      ))}
    </div>
  )
}
