"use client"

import { FadeUp } from '@/components/animations'
import { Building2, Star, FileText, Users } from 'lucide-react'

const stats = [
  { value: '10,000+', label: 'Businesses Optimized', icon: Building2 },
  { value: '2M+', label: 'Reviews Managed', icon: Star },
  { value: '100K+', label: 'Local Posts Published', icon: FileText },
  { value: '500+', label: 'Agencies Using Platform', icon: Users },
]

export function TrustedSection() {
  return (
    <section className="py-20 border-y border-border/50">
      <div className="container mx-auto px-4">
        <FadeUp>
          <p className="text-center text-sm text-muted-foreground mb-10 uppercase tracking-wider">
            Trusted by Local Businesses Worldwide
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
