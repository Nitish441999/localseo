"use client"

import { FadeUp, StaggerContainer, StaggerItem, HoverScale } from '@/components/animations'
import { Card, CardContent } from '@/components/ui/card'
import { 
  MessageSquare, 
  Building2, 
  MapPin, 
  Grid3X3, 
  Search, 
  FileSearch,
  FileText,
  Users,
  Layers,
  Bot
} from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'AI Review Reply Generator',
    description: 'Automatically respond to Google reviews with AI-powered, personalized replies that maintain your brand voice.',
    gradient: 'from-primary to-purple-400',
  },
  {
    icon: Building2,
    title: 'GBP Automation',
    description: 'Manage posts, updates, offers, and complete profile optimization for your Google Business Profile.',
    gradient: 'from-purple-400 to-pink-400',
  },
  {
    icon: MapPin,
    title: 'Local Rank Tracker',
    description: 'Track your Google Maps keyword rankings by city, zip code, and neighborhood with precision.',
    gradient: 'from-pink-400 to-orange-400',
  },
  {
    icon: Grid3X3,
    title: 'Geo Grid Heatmap',
    description: 'Visualize your ranking positions across different locations with interactive heatmap displays.',
    gradient: 'from-orange-400 to-yellow-400',
  },
  {
    icon: Search,
    title: 'Citation & NAP Scanner',
    description: 'Detect inconsistent business listings and NAP (Name, Address, Phone) data across the web.',
    gradient: 'from-yellow-400 to-green-400',
  },
  {
    icon: FileSearch,
    title: 'Local SEO Audit Tool',
    description: 'Comprehensive analysis of local SEO issues with actionable recommendations for improvement.',
    gradient: 'from-green-400 to-cyan-400',
  },
  {
    icon: FileText,
    title: 'AI SEO Content Generator',
    description: 'Generate GBP posts, FAQs, local landing pages, and SEO-optimized content automatically.',
    gradient: 'from-cyan-400 to-blue-400',
  },
  {
    icon: Users,
    title: 'Competitor Analysis',
    description: 'Compare your local competitors visibility, rankings, and reviews to stay ahead.',
    gradient: 'from-blue-400 to-indigo-400',
  },
  {
    icon: Layers,
    title: 'Multi-location Management',
    description: 'Manage hundreds of business locations from a single dashboard with bulk operations.',
    gradient: 'from-indigo-400 to-violet-400',
  },
  {
    icon: Bot,
    title: 'AI Visibility Tracking',
    description: 'Track your visibility on ChatGPT, Gemini, Perplexity, and other AI search platforms.',
    gradient: 'from-violet-400 to-primary',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Features
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Complete Local SEO Toolkit
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-muted-foreground text-pretty">
              Everything you need to dominate local search results and grow your business visibility.
            </p>
          </FadeUp>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4" staggerDelay={0.05}>
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <HoverScale>
                <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 h-full">
                  <CardContent className="p-5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-3`}>
                      <feature.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </HoverScale>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
