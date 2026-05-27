"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { FadeUp, FadeIn } from '@/components/animations'
import { ArrowRight, Play, MapPin, Star, Clock, Building2, CreditCard } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(110,78,242,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(110,78,242,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <FadeUp>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">AI-Powered Local SEO Platform</span>
              <ArrowRight className="w-4 h-4 text-primary" />
            </div>
          </FadeUp>

          {/* Heading */}
          <FadeUp delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="text-foreground">Automate Your Local SEO &</span>
              <br />
              <span className="gradient-text">Rank Higher on Google Maps</span>
            </h1>
          </FadeUp>

          {/* Subtitle */}
          <FadeUp delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 text-pretty">
              AI-powered tools for Google Business Profile optimization, review automation, 
              rank tracking, citations, and local visibility growth.
            </p>
          </FadeUp>

          {/* CTA Buttons */}
          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-gradient-to-r from-primary to-purple-500 hover:opacity-90 transition-opacity px-8 h-12 text-base">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="px-8 h-12 text-base border-border hover:bg-secondary/50">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </div>
          </FadeUp>

          {/* Hero Features */}
          <FadeUp delay={0.35}>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
              {[
                { icon: CreditCard, label: 'No credit card required' },
                { icon: Clock, label: 'Setup in 5 minutes' },
                { icon: Star, label: 'AI-powered optimization' },
                { icon: Building2, label: 'Multi-location support' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <item.icon className="w-4 h-4 text-primary" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Hero Visual */}
          <FadeIn delay={0.5}>
            <div className="mt-16 relative">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="relative mx-auto max-w-4xl"
              >
                {/* Dashboard Preview */}
                <div className="glass rounded-2xl p-2 glow">
                  <div className="bg-card rounded-xl overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-destructive/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                      </div>
                      <div className="flex-1 flex justify-center">
                        <div className="px-4 py-1 bg-secondary/50 rounded-md text-xs text-muted-foreground">
                          app.localrank.ai
                        </div>
                      </div>
                    </div>
                    <div className="p-6 bg-gradient-to-br from-card via-card to-secondary/30">
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        {[
                          { icon: MapPin, label: 'Rank Tracker', color: 'from-primary to-purple-400', value: '#1 in 12 keywords' },
                          { icon: Star, label: 'Review Score', color: 'from-purple-400 to-pink-400', value: '4.8 avg rating' },
                          { icon: Building2, label: 'GBP Health', color: 'from-pink-400 to-orange-400', value: '94% optimized' },
                        ].map((item) => (
                          <div key={item.label} className="p-4 bg-secondary/30 rounded-xl border border-border/50">
                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-3`}>
                              <item.icon className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div className="text-sm font-medium text-foreground">{item.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">{item.value}</div>
                          </div>
                        ))}
                      </div>
                      <div className="h-32 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center border border-border/30">
                        <span className="text-muted-foreground text-sm">Local SEO Analytics Dashboard</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 glass p-4 rounded-2xl hidden lg:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">New Review</div>
                      <div className="text-xs text-muted-foreground">AI replied in 2s</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-6 glass p-4 rounded-2xl hidden lg:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Ranking Up</div>
                      <div className="text-xs text-muted-foreground">+5 positions today</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
