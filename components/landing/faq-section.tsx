"use client"

import { FadeUp } from '@/components/animations'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'How does the Google Business Profile automation work?',
    answer: 'Our platform connects securely to your GBP via OAuth. Once connected, you can automate posts, manage reviews, update business info, and track performance—all from one dashboard. The AI handles review responses while maintaining your brand voice.',
  },
  {
    question: 'Will the AI review replies sound natural and on-brand?',
    answer: 'Yes! During setup, you train our AI with your brand voice, common responses, and business details. The AI generates personalized replies that match your tone. You can review and edit responses before they go live, or enable full automation.',
  },
  {
    question: 'How accurate is the local rank tracking?',
    answer: 'Our rank tracker checks actual Google Maps results from specific geographic coordinates. We track rankings at the city, zip code, and even street level. The geo grid heatmap shows exactly where you rank across your service area.',
  },
  {
    question: 'Can I manage multiple business locations?',
    answer: 'Absolutely! Our Growth and Agency plans support multiple locations. Manage all your businesses from one dashboard, run bulk operations, and generate consolidated or individual reports. Perfect for franchises and agencies.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes, all plans include a 14-day free trial with full access to features. No credit card required to start. You can upgrade, downgrade, or cancel anytime during or after the trial.',
  },
  {
    question: 'Do you offer white-label solutions for agencies?',
    answer: 'Yes, our Agency plan includes complete white-label capabilities. Customize the dashboard with your branding, send reports with your logo, and give clients access to their own portal—all under your brand.',
  },
  {
    question: 'What is AI Visibility Tracking?',
    answer: 'Beyond traditional search, we track how your business appears in AI-powered search tools like ChatGPT, Google Gemini, and Perplexity. As AI search grows, this helps ensure your business is visible in these new discovery channels.',
  },
  {
    question: 'How does the citation and NAP scanner work?',
    answer: 'Our scanner searches 100+ directories and data aggregators to find your business listings. It identifies inconsistencies in your Name, Address, and Phone (NAP) data that can hurt local SEO. We provide a report with issues and fix recommendations.',
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              FAQ
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Frequently Asked Questions
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-muted-foreground text-pretty">
              Got questions about local SEO automation? We have answers. Reach out if you need more help.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={0.3}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card/50 border border-border/50 rounded-2xl px-6 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
