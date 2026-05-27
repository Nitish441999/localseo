"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeUp } from '@/components/animations'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

const testimonials = [
  {
    quote: "LocalRank AI completely transformed our online presence. We went from page 3 to the top 3 in Google Maps within 2 months. The AI review replies save us hours every week!",
    author: 'Maria Garcia',
    role: 'Owner',
    company: 'Garcia Family Restaurant',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
    rating: 5,
  },
  {
    quote: "As an agency managing 50+ local businesses, this platform is a game-changer. The white-label reports and multi-location dashboard make our workflow incredibly efficient.",
    author: 'James Mitchell',
    role: 'Founder',
    company: 'LocalBoost Marketing Agency',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
    rating: 5,
  },
  {
    quote: "The geo grid heatmap showed us exactly where we were invisible to local customers. After optimizing based on those insights, our patient inquiries increased by 40%.",
    author: 'Dr. Sarah Chen',
    role: 'Practice Owner',
    company: 'Bright Smile Dental Clinic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=drchen',
    rating: 5,
  },
  {
    quote: "We manage 12 locations and LocalRank AI makes it feel like managing just one. The citation scanner found inconsistencies we had no idea existed. Highly recommend!",
    author: 'Robert Johnson',
    role: 'Marketing Director',
    company: 'QuickFit Gyms',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=robert',
    rating: 5,
  },
  {
    quote: "The AI-generated GBP posts are surprisingly good. They match our brand voice perfectly and we have seen a 60% increase in profile views since we started using the platform.",
    author: 'Emily Watson',
    role: 'Owner',
    company: 'Watson Plumbing Services',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emily',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Testimonials
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Loved by Local Businesses
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-muted-foreground text-pretty">
              See how businesses like yours are dominating local search with LocalRank AI.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={0.3}>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-card/50 border-border/50">
                    <CardContent className="p-8 md:p-12">
                      <div className="flex gap-1 mb-6">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Quote className="w-12 h-12 text-primary/30 mb-6" />
                      <p className="text-xl md:text-2xl text-foreground mb-8 leading-relaxed">
                        {testimonials[currentIndex].quote}
                      </p>
                      <div className="flex items-center gap-4">
                        <img
                          src={testimonials[currentIndex].avatar}
                          alt={testimonials[currentIndex].author}
                          className="w-14 h-14 rounded-full bg-secondary"
                        />
                        <div>
                          <div className="font-semibold text-foreground">
                            {testimonials[currentIndex].author}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prev}
                  className="rounded-full border-border hover:bg-secondary"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex 
                          ? 'bg-primary w-6' 
                          : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                      }`}
                    />
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={next}
                  className="rounded-full border-border hover:bg-secondary"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
