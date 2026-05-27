"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { FadeUp } from '@/components/animations'
import { Code, Copy, RefreshCw, Loader2, Play } from 'lucide-react'
import { toast } from 'sonner'

export default function CodeAssistantPage() {
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [action, setAction] = useState('explain')

  const handleAnalyze = async () => {
    if (!code.trim()) {
      toast.error('Please enter some code')
      return
    }
    
    setIsLoading(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    const outputs: Record<string, string> = {
      explain: `# Code Explanation

This code appears to be a JavaScript/TypeScript function. Here's a breakdown:

## Overview
The code implements a standard pattern commonly used in modern web applications.

## Key Components
1. **Variable declarations** - Define the data structures
2. **Logic flow** - Control the execution path
3. **Return values** - Output the results

## Suggestions
- Consider adding error handling
- Add TypeScript types for better maintainability
- Extract magic numbers into constants

## Performance Notes
The time complexity is O(n) and space complexity is O(1).`,
      optimize: `# Optimized Code

\`\`\`typescript
// Original code has been optimized:
// - Reduced memory allocations
// - Improved loop efficiency
// - Added memoization where applicable

${code}

// Optimizations applied:
// 1. Used const instead of let where possible
// 2. Replaced forEach with for...of for better performance
// 3. Added early returns to reduce unnecessary computation
\`\`\`

## Performance Improvement
Estimated 15-20% faster execution time.`,
      debug: `# Debug Analysis

## Potential Issues Found

### Issue 1: Possible null reference
- Location: Line 3
- Severity: Medium
- Fix: Add null check before accessing property

### Issue 2: Missing error handling
- Location: Throughout
- Severity: High
- Fix: Wrap in try-catch block

### Issue 3: Type coercion
- Location: Line 7
- Severity: Low
- Fix: Use strict equality (===)

## Recommendations
1. Add input validation
2. Implement proper error boundaries
3. Add logging for debugging`,
      document: `# Generated Documentation

## Function Overview
This function performs data processing operations.

## Parameters
| Name | Type | Description |
|------|------|-------------|
| input | any | The input data to process |
| options | object | Configuration options |

## Returns
- **Type**: Promise<Result>
- **Description**: Processed data object

## Example Usage
\`\`\`typescript
const result = await processData(input, { 
  format: 'json' 
});
\`\`\`

## Notes
- Async function - requires await
- Throws on invalid input`,
    }
    
    setOutput(outputs[action] || outputs.explain)
    setIsLoading(false)
    toast.success('Analysis complete!')
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    toast.success('Copied to clipboard!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Code Assistant</h1>
          <p className="text-muted-foreground mt-1">
            Analyze, optimize, debug, and document your code with AI.
          </p>
        </div>
      </FadeUp>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <FadeUp delay={0.1}>
          <Card className="bg-card/50 border-border/50 h-full">
            <CardHeader>
              <CardTitle className="text-foreground">Input</CardTitle>
              <CardDescription>Paste your code below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code" className="text-foreground">Code</Label>
                <Textarea
                  id="code"
                  placeholder="function example() {
  const data = fetchData();
  return data.map(item => item.value);
}"
                  rows={12}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="bg-secondary/50 border-border focus:border-primary resize-none font-mono text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Action</Label>
                <select 
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground"
                >
                  <option value="explain">Explain Code</option>
                  <option value="optimize">Optimize Code</option>
                  <option value="debug">Find Bugs</option>
                  <option value="document">Generate Docs</option>
                </select>
              </div>
              <Button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-purple-500 hover:opacity-90"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Analyze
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
                  <CardDescription>AI analysis results</CardDescription>
                </div>
                {output && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={handleCopy} className="border-border">
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleAnalyze} className="border-border">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {output ? (
                <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 min-h-[300px] overflow-auto">
                  <pre className="text-sm text-foreground whitespace-pre-wrap font-mono">{output}</pre>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 min-h-[300px] flex items-center justify-center">
                  <div className="text-center">
                    <Code className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Enter your code and click analyze to see results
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
