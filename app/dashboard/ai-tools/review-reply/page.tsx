"use client"

import { useState } from 'react'
import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Star, Bot, Copy, Check, Wand2 } from 'lucide-react'

const reviewExamples = [
  { stars: 5, text: 'Amazing service! Fixed our drain in no time. Highly recommend!' },
  { stars: 4, text: 'Good work, though the pricing was a bit higher than expected.' },
  { stars: 3, text: 'Decent job but had to wait longer than promised.' },
]

export default function ReviewReplyPage() {
  const [selectedReview, setSelectedReview] = useState(reviewExamples[0])
  const [generatedReply, setGeneratedReply] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateReply = () => {
    setIsGenerating(true)
    setTimeout(() => {
      if (selectedReview.stars >= 4) {
        setGeneratedReply(`Thank you so much for your wonderful ${selectedReview.stars}-star review! We're thrilled to hear that you had a great experience with our team. Your satisfaction is our top priority, and feedback like yours motivates us to continue delivering exceptional service. We look forward to serving you again in the future!`)
      } else {
        setGeneratedReply(`Thank you for taking the time to share your feedback. We sincerely apologize that your experience didn't meet your expectations. Your feedback is invaluable to us, and we're committed to improving. We'd love the opportunity to make things right - please reach out to us directly so we can address your concerns personally.`)
      }
      setIsGenerating(false)
    }, 1500)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedReply)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Review Reply Generator</h1>
          <p className="text-muted-foreground mt-1">Generate professional, personalized responses to Google reviews</p>
        </div>
      </FadeUp>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <FadeUp delay={0.1}>
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Review Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Quick Examples */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Quick Examples</label>
                <div className="flex flex-wrap gap-2">
                  {reviewExamples.map((review, i) => (
                    <Button
                      key={i}
                      variant={selectedReview === review ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedReview(review)}
                      className={selectedReview === review ? 'bg-primary' : ''}
                    >
                      <Star className={`w-4 h-4 mr-1 ${selectedReview === review ? 'fill-white' : 'fill-yellow-400 text-yellow-400'}`} />
                      {review.stars}-star
                    </Button>
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Customer Review</label>
                <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < selectedReview.stars ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`}
                        />
                      ))}
                    </div>
                    <Badge variant="outline">{selectedReview.stars} stars</Badge>
                  </div>
                  <p className="text-foreground">{selectedReview.text}</p>
                </div>
              </div>

              {/* Custom Input */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Or paste your own review</label>
                <Textarea
                  placeholder="Paste the customer review here..."
                  className="min-h-[100px]"
                  onChange={(e) => setSelectedReview({ stars: 5, text: e.target.value })}
                />
              </div>

              <Button 
                onClick={generateReply}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-primary to-purple-500"
              >
                {isGenerating ? (
                  <>
                    <Bot className="w-4 h-4 mr-2 animate-pulse" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate Reply
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </FadeUp>

        {/* Output */}
        <FadeUp delay={0.2}>
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                AI Generated Reply
              </CardTitle>
            </CardHeader>
            <CardContent>
              {generatedReply ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 min-h-[200px]">
                    <p className="text-foreground whitespace-pre-wrap">{generatedReply}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={copyToClipboard} variant="outline" className="flex-1">
                      {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                      {copied ? 'Copied!' : 'Copy Reply'}
                    </Button>
                    <Button onClick={generateReply} variant="outline">
                      <Wand2 className="w-4 h-4 mr-2" />
                      Regenerate
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[200px] text-center">
                  <Bot className="w-12 h-12 text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">Generated reply will appear here</p>
                  <p className="text-sm text-muted-foreground/70">Click "Generate Reply" to start</p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeUp>
      </div>
    </div>
  )
}
