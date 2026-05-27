"use client"

import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Link2, Bot, Settings, TrendingUp } from 'lucide-react'

const steps = [
  {
    icon: Link2,
    step: '01',
    title: 'Connect Your Google Business Profile',
    description: 'Link your GBP account securely in seconds. We support multi-location businesses and agencies.',
    features: ['OAuth secure connection', 'Multi-location support', 'Agency management'],
  },
  {
    icon: Bot,
    step: '02',
    title: 'Train AI with Your Business Details',
    description: 'Our AI learns your brand voice, services, and unique selling points for personalized responses.',
    features: ['Brand voice training', 'Service catalog setup', 'Competitor analysis'],
  },
  {
    icon: Settings,
    step: '03',
    title: 'Enable Automation Tools',
    description: 'Turn on AI review replies, auto-posting, rank tracking, and citation monitoring.',
    features: ['Review automation', 'Smart scheduling', 'Alert configuration'],
  },
  {
    icon: TrendingUp,
    step: '04',
    title: 'Track Rankings and Customer Growth',
    description: 'Monitor your local SEO performance with detailed analytics and actionable insights.',
    features: ['Real-time rankings', 'Review analytics', 'Growth reports'],
  },
]

export function HowItWorksSection() {
  return (
    <section id="solutions" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              How It Works
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Get Started in 4 Simple Steps
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-muted-foreground text-pretty">
              From setup to dominating local search results in minutes, not months.
            </p>
          </FadeUp>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
          {steps.map((step) => (
            <StaggerItem key={step.step}>
              <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 group h-full relative overflow-hidden">
                <div className="absolute top-4 right-4 text-6xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                  {step.step}
                </div>
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center mb-2">
                    <step.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{step.description}</p>
                  <ul className="space-y-2 mb-4">
                    {step.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp delay={0.5}>
          <div className="text-center mt-12">
            <Button className="bg-gradient-to-r from-primary to-purple-500 hover:opacity-90">
              Get Started Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
