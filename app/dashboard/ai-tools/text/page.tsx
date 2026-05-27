"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { FadeUp } from '@/components/animations'
import { Wand2, Copy, RefreshCw, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function TextGenerationPage() {
  const [prompt, setPrompt] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }
    
    setIsLoading(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setOutput(`Based on your prompt: "${prompt}"

Here is the AI-generated content that would normally come from the GPT-4 API. This is a placeholder demonstrating the text generation interface.

The actual implementation would connect to your preferred AI model through the NexusAI API, processing your prompt and returning high-quality generated text.

Key features:
- Natural language understanding
- Context-aware responses  
- Multiple output formats
- Customizable tone and style

This response demonstrates the UI flow and user experience of the text generation tool.`)
    
    setIsLoading(false)
    toast.success('Text generated successfully!')
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    toast.success('Copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Text Generation</h1>
          <p className="text-muted-foreground mt-1">
            Generate high-quality content with AI assistance.
          </p>
        </div>
      </FadeUp>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <FadeUp delay={0.1}>
          <Card className="bg-card/50 border-border/50 h-full">
            <CardHeader>
              <CardTitle className="text-foreground">Input</CardTitle>
              <CardDescription>Enter your prompt below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prompt" className="text-foreground">Prompt</Label>
                <Textarea
                  id="prompt"
                  placeholder="Write a blog post about the future of AI..."
                  rows={8}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="bg-secondary/50 border-border focus:border-primary resize-none"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Model</Label>
                <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                  <option value="gpt4">GPT-4 Turbo</option>
                  <option value="claude">Claude 3</option>
                  <option value="gemini">Gemini Pro</option>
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
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </FadeUp>

        {/* Output */}
        <FadeUp delay={0.2}>
          <Card className="bg-card/50 border-border/50 h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Output</CardTitle>
                  <CardDescription>Generated content will appear here</CardDescription>
                </div>
                {output && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={handleCopy} className="border-border">
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleGenerate} className="border-border">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {output ? (
                <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 min-h-[200px]">
                  <p className="text-foreground whitespace-pre-wrap">{output}</p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 min-h-[200px] flex items-center justify-center">
                  <p className="text-muted-foreground text-center">
                    Enter a prompt and click generate to see results
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeUp>
      </div>
    </div>
  )
}
