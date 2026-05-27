"use client"

import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, FileText, Image, MessageSquare, Code, Mic, Video } from 'lucide-react'

const services = [
  {
    icon: FileText,
    title: 'Text Generation',
    description: 'Create compelling copy, articles, and documentation with AI assistance.',
    features: ['Blog Posts', 'Marketing Copy', 'Technical Docs'],
  },
  {
    icon: Image,
    title: 'Image Creation',
    description: 'Generate stunning visuals and artwork from text descriptions.',
    features: ['Art Generation', 'Photo Editing', 'Brand Assets'],
  },
  {
    icon: MessageSquare,
    title: 'AI Chatbots',
    description: 'Build intelligent chatbots for customer support and engagement.',
    features: ['24/7 Support', 'Multi-language', 'Custom Training'],
  },
  {
    icon: Code,
    title: 'Code Assistant',
    description: 'Accelerate development with AI-powered code generation and review.',
    features: ['Code Generation', 'Bug Detection', 'Refactoring'],
  },
  {
    icon: Mic,
    title: 'Voice AI',
    description: 'Convert speech to text and generate natural voice outputs.',
    features: ['Transcription', 'Voice Cloning', 'Translation'],
  },
  {
    icon: Video,
    title: 'Video Analysis',
    description: 'Extract insights and metadata from video content automatically.',
    features: ['Object Detection', 'Summarization', 'Captioning'],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Services
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              AI Solutions for Every Need
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-muted-foreground text-pretty">
              Comprehensive AI services to power your business and creative projects.
            </p>
          </FadeUp>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 group h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-2 group-hover:bg-primary/10 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="ghost" className="text-primary hover:text-primary/80 p-0 h-auto">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
