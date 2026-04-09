"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen bg-background px-4 pt-24 md:px-8 md:pt-32">
      {/* Main Content */}
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
            Elite IT Recruitment Since 2014
          </span>
        </div>

        {/* Main Headline - Large Typography */}
        <h1 className="mb-12 max-w-5xl text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight text-foreground">
          RECRUIT
          <span className="block text-accent">MENT.</span>
        </h1>

        {/* Subtitle with thick border */}
        <div className="mb-16 max-w-xl border-l-4 border-foreground pl-6">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            We connect Bulgaria&apos;s top tech talent with innovative companies. 
            No fluff. Just the right people for the right roles.
          </p>
        </div>

        {/* CTA Buttons - Brutalist style */}
        <div className="mb-20 flex flex-wrap gap-4">
          <Button 
            size="lg"
            className="h-14 border-2 border-foreground bg-foreground px-10 text-sm font-bold uppercase tracking-widest text-background transition-all hover:bg-background hover:text-foreground"
          >
            Hire Talent
            <ArrowRight className="ml-3 h-4 w-4" />
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="h-14 border-2 border-foreground bg-transparent px-10 text-sm font-bold uppercase tracking-widest text-foreground transition-all hover:bg-foreground hover:text-background"
          >
            Find a Job
          </Button>
        </div>

        {/* Marquee */}
        <div className="overflow-hidden border-y-2 border-foreground py-4">
          <div className="animate-marquee flex whitespace-nowrap">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center">
                {["Storytelling", "Branding", "IT Hiring", "Executive Search", "Remote Teams", "Tech Leads", "Culture Fit"].map((item) => (
                  <span key={`${item}-${i}`} className="mx-8 text-sm font-medium uppercase tracking-[0.2em] text-foreground">
                    {item} <span className="mx-2 text-accent">***</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
