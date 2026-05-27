"use client"

import { useState } from 'react'
import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Star, MessageSquare, ThumbsUp, ThumbsDown, Bot, Clock, Filter } from 'lucide-react'

const reviews = [
  {
    id: 1,
    author: 'John D.',
    rating: 5,
    date: '2 hours ago',
    text: 'Excellent service! They arrived within 30 minutes and fixed our leaky pipe quickly. Very professional and reasonably priced.',
    replied: true,
    replyText: 'Thank you so much for your kind words, John! We are thrilled to hear you had a great experience...',
  },
  {
    id: 2,
    author: 'Sarah M.',
    rating: 4,
    date: '1 day ago',
    text: 'Good work overall. The plumber was knowledgeable and fixed the issue. Could have been a bit faster with scheduling.',
    replied: false,
    replyText: null,
  },
  {
    id: 3,
    author: 'Mike R.',
    rating: 5,
    date: '3 days ago',
    text: 'Best plumbing service in town! Have used them multiple times and they never disappoint. Highly recommend!',
    replied: true,
    replyText: 'Thank you for being such a loyal customer, Mike! We truly appreciate your continued trust in our services...',
  },
  {
    id: 4,
    author: 'Lisa T.',
    rating: 3,
    date: '5 days ago',
    text: 'Decent service but the pricing was higher than expected. Work quality was good though.',
    replied: false,
    replyText: null,
  },
]

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className="space-y-6">
      <FadeUp>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reviews</h1>
            <p className="text-muted-foreground mt-1">Manage and respond to your Google reviews</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
              <Bot className="w-4 h-4 mr-2" />
              Enable AI Auto-Reply
            </Button>
          </div>
        </div>
      </FadeUp>

      {/* Stats */}
      <FadeUp delay={0.1}>
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-2xl font-bold text-foreground">4.8</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Average Rating</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-foreground">127</div>
              <div className="text-sm text-muted-foreground">Total Reviews</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="text-sm text-muted-foreground">This Month</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-foreground">96%</div>
              <div className="text-sm text-muted-foreground">Response Rate</div>
            </CardContent>
          </Card>
        </div>
      </FadeUp>

      {/* Tabs */}
      <FadeUp delay={0.2}>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="all">All Reviews</TabsTrigger>
            <TabsTrigger value="pending">Pending Reply (2)</TabsTrigger>
            <TabsTrigger value="replied">Replied</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6 space-y-4">
            {reviews.filter(r => {
              if (activeTab === 'pending') return !r.replied
              if (activeTab === 'replied') return r.replied
              return true
            }).map((review) => (
              <Card key={review.id} className="bg-card/50 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-medium">{review.author[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{review.author}</div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`}
                                />
                              ))}
                            </div>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {review.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-foreground mb-4">{review.text}</p>
                      
                      {review.replied ? (
                        <div className="bg-secondary/30 rounded-xl p-4 border-l-2 border-primary">
                          <div className="flex items-center gap-2 mb-2">
                            <Bot className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-foreground">Your Reply</span>
                            <Badge variant="outline" className="text-xs bg-green-500/10 text-green-400 border-green-500/30">
                              AI Generated
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{review.replyText}</p>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-gradient-to-r from-primary to-purple-500">
                            <Bot className="w-4 h-4 mr-2" />
                            Generate AI Reply
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Write Reply
                          </Button>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="text-green-400 hover:bg-green-500/10">
                        <ThumbsUp className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-400 hover:bg-red-500/10">
                        <ThumbsDown className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </FadeUp>
    </div>
  )
}
