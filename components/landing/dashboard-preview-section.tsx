"use client"

import { FadeUp, FadeIn } from '@/components/animations'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Star, 
  TrendingUp,
  Activity,
  BarChart3,
  MessageSquare,
  Grid3X3,
  Bell
} from 'lucide-react'

export function DashboardPreviewSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Dashboard
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Powerful Analytics at Your Fingertips
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-muted-foreground text-pretty">
              Monitor your local SEO performance with real-time analytics, ranking charts, and AI-powered recommendations.
            </p>
          </FadeUp>
        </div>

        <FadeIn delay={0.3}>
          <div className="relative max-w-6xl mx-auto">
            {/* Main Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass rounded-3xl p-3 glow"
            >
              <div className="bg-card rounded-2xl overflow-hidden">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 bg-background/50 rounded-md text-xs text-muted-foreground">
                      dashboard.localrank.ai
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="flex">
                  {/* Sidebar Preview */}
                  <div className="hidden md:block w-56 border-r border-border bg-sidebar p-4">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-400" />
                      <span className="font-semibold text-foreground">LocalRank AI</span>
                    </div>
                    <nav className="space-y-1">
                      {[
                        { icon: Activity, label: 'Overview', active: true },
                        { icon: MapPin, label: 'Rank Tracking', active: false },
                        { icon: Star, label: 'Reviews', active: false },
                        { icon: BarChart3, label: 'Analytics', active: false },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                            item.active 
                              ? 'bg-primary/10 text-primary' 
                              : 'text-muted-foreground'
                          }`}
                        >
                          <item.icon className="w-4 h-4" />
                          {item.label}
                        </div>
                      ))}
                    </nav>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 p-6 bg-background">
                    {/* Stats Row */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      {[
                        { label: 'Average Ranking', value: '#3.2', change: '+2', icon: MapPin },
                        { label: 'Reviews This Month', value: '48', change: '+12', icon: Star },
                        { label: 'GBP Score', value: '94%', change: '+5%', icon: Activity },
                        { label: 'Local Visibility', value: '87%', change: '+8%', icon: TrendingUp },
                      ].map((stat) => (
                        <div key={stat.label} className="p-4 rounded-xl bg-card border border-border">
                          <div className="flex items-center justify-between mb-2">
                            <stat.icon className="w-4 h-4 text-muted-foreground" />
                            <span className="text-xs text-green-400">{stat.change}</span>
                          </div>
                          <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Chart Area */}
                    <div className="grid lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 p-4 rounded-xl bg-card border border-border">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-medium text-foreground">Keyword Rankings</h3>
                          <span className="text-xs text-muted-foreground">Last 30 days</span>
                        </div>
                        <div className="h-40 flex items-end gap-2">
                          {[5, 4, 3, 3, 2, 2, 1].map((pos, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-1">
                              <div 
                                className="w-full bg-gradient-to-t from-primary to-purple-400 rounded-t-sm"
                                style={{ height: `${(8 - pos) * 12.5}%` }}
                              />
                              <span className="text-xs text-muted-foreground">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-card border border-border">
                        <h3 className="font-medium text-foreground mb-4">Top Keywords</h3>
                        <div className="space-y-3">
                          {[
                            { name: 'plumber near me', position: 1 },
                            { name: 'emergency plumber', position: 2 },
                            { name: '24hr plumbing', position: 3 },
                          ].map((keyword) => (
                            <div key={keyword.name}>
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span className="text-foreground truncate">{keyword.name}</span>
                                <span className="text-primary font-medium">#{keyword.position}</span>
                              </div>
                              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-primary to-purple-400 rounded-full"
                                  style={{ width: `${100 - (keyword.position - 1) * 20}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 glass p-3 rounded-xl hidden lg:block"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <div className="text-xs font-medium text-foreground">AI Review Reply</div>
                  <div className="text-xs text-green-400">Sent automatically</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 glass p-3 rounded-xl hidden lg:block"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Grid3X3 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-medium text-foreground">Geo Grid Updated</div>
                  <div className="text-xs text-muted-foreground">15 locations scanned</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 -right-8 glass p-3 rounded-xl hidden xl:block"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs font-medium text-foreground">New 5-star review!</div>
                  <div className="text-xs text-muted-foreground">2 minutes ago</div>
                </div>
              </div>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
