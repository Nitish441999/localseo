"use client"

import { useState } from 'react'
import { FadeUp } from '@/components/animations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Bot, Copy, Check, Wand2, FileText } from 'lucide-react'

export default function ContentGeneratorPage() {
  const [contentType, setContentType] = useState('gbp-post')
  const [topic, setTopic] = useState('')
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const contentTypes = [
    { value: 'gbp-post', label: 'GBP Post' },
    { value: 'gbp-offer', label: 'GBP Offer/Update' },
    { value: 'faq', label: 'FAQ Answer' },
    { value: 'local-page', label: 'Local Landing Page' },
    { value: 'service-desc', label: 'Service Description' },
  ]

  const generateContent = () => {
    setIsGenerating(true)
    setTimeout(() => {
      if (contentType === 'gbp-post') {
        setGeneratedContent(`🔧 ${topic || 'Expert Plumbing Services'} in Your Area!\n\nLooking for reliable ${topic?.toLowerCase() || 'plumbing solutions'}? Our certified technicians are ready to help 24/7!\n\n✅ Same-day service available\n✅ Upfront pricing, no surprises\n✅ 100% satisfaction guaranteed\n\n📞 Call now for a free estimate!\n\n#LocalPlumber #PlumbingServices #EmergencyPlumber`)
      } else if (contentType === 'faq') {
        setGeneratedContent(`Q: ${topic || 'How quickly can you respond to emergencies?'}\n\nA: We understand that plumbing emergencies don't wait, which is why we offer 24/7 emergency services with typical response times of 30-60 minutes in our service area. Our technicians are always on standby, equipped with the tools and parts needed to handle most common emergencies on the spot. When you call, we'll dispatch the nearest available technician to your location immediately.`)
      } else {
        setGeneratedContent(`Welcome to [Your Business Name] - Your Trusted Local ${topic || 'Plumbing'} Experts\n\nWith over 20 years of experience serving the local community, we've built our reputation on quality workmanship, honest pricing, and exceptional customer service.\n\nOur Services Include:\n• Emergency repairs\n• Installations and replacements\n• Maintenance and inspections\n• And much more!\n\nContact us today for a free consultation.`)
      }
      setIsGenerating(false)
    }, 1500)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Content Generator</h1>
          <p className="text-muted-foreground mt-1">Create SEO-optimized content for your Google Business Profile and website</p>
        </div>
      </FadeUp>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <FadeUp delay={0.1}>
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Content Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Content Type</label>
                <Select value={contentType} onValueChange={setContentType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {contentTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Topic / Keywords</label>
                <Input
                  placeholder="e.g., Emergency Drain Cleaning, Water Heater Installation"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Additional Context (Optional)</label>
                <Textarea
                  placeholder="Add any specific details, promotions, or information you want to include..."
                  className="min-h-[100px]"
                />
              </div>

              <Button 
                onClick={generateContent}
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
                    Generate Content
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
                <FileText className="w-5 h-5 text-primary" />
                Generated Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              {generatedContent ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 min-h-[250px]">
                    <p className="text-foreground whitespace-pre-wrap">{generatedContent}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={copyToClipboard} variant="outline" className="flex-1">
                      {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                      {copied ? 'Copied!' : 'Copy Content'}
                    </Button>
                    <Button onClick={generateContent} variant="outline">
                      <Wand2 className="w-4 h-4 mr-2" />
                      Regenerate
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[250px] text-center">
                  <FileText className="w-12 h-12 text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">Generated content will appear here</p>
                  <p className="text-sm text-muted-foreground/70">Select content type and click generate</p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeUp>
      </div>
    </div>
  )
}
