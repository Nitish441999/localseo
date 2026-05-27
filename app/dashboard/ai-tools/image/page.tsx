"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { FadeUp } from '@/components/animations'
import { ImageIcon, Download, RefreshCw, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function ImageCreationPage() {
  const [prompt, setPrompt] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }
    
    setIsLoading(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000))
    
    // Use a placeholder image
    setGeneratedImage(`https://picsum.photos/seed/${encodeURIComponent(prompt)}/512/512`)
    
    setIsLoading(false)
    toast.success('Image generated successfully!')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Image Creation</h1>
          <p className="text-muted-foreground mt-1">
            Generate stunning visuals from text descriptions.
          </p>
        </div>
      </FadeUp>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <FadeUp delay={0.1}>
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Input</CardTitle>
              <CardDescription>Describe the image you want to create</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prompt" className="text-foreground">Prompt</Label>
                <Textarea
                  id="prompt"
                  placeholder="A futuristic city at sunset with flying cars..."
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="bg-secondary/50 border-border focus:border-primary resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Model</Label>
                  <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                    <option value="dalle3">DALL-E 3</option>
                    <option value="midjourney">Midjourney</option>
                    <option value="stable">Stable Diffusion</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Style</Label>
                  <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                    <option value="vivid">Vivid</option>
                    <option value="natural">Natural</option>
                    <option value="artistic">Artistic</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Size</Label>
                <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                  <option value="1024x1024">1024 x 1024</option>
                  <option value="1792x1024">1792 x 1024</option>
                  <option value="1024x1792">1024 x 1792</option>
                </select>
              </div>
              <Button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-purple-500 hover:opacity-90"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Generate Image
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
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Output</CardTitle>
                  <CardDescription>Your generated image</CardDescription>
                </div>
                {generatedImage && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="border-border">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleGenerate} className="border-border">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="aspect-square rounded-xl bg-secondary/30 border border-border/50 flex items-center justify-center">
                  <div className="text-center">
                    <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto mb-4" />
                    <p className="text-muted-foreground">Creating your masterpiece...</p>
                  </div>
                </div>
              ) : generatedImage ? (
                <div className="aspect-square rounded-xl overflow-hidden bg-secondary/30 border border-border/50">
                  <img
                    src={generatedImage}
                    alt="Generated image"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-square rounded-xl bg-secondary/30 border border-border/50 flex items-center justify-center">
                  <div className="text-center">
                    <ImageIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Enter a prompt and click generate to see results
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeUp>
      </div>
    </div>
  )
}
