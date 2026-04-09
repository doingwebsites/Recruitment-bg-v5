"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    title: "Permanent Placement",
    description: "End-to-end recruitment for full-time positions. We handle sourcing, screening, and negotiation to ensure you get talent that stays.",
  },
  {
    title: "Executive Search",
    description: "C-level and VP placements with discretion and precision. Finding leaders who shape company culture and drive growth.",
  },
  {
    title: "Remote Talent",
    description: "Access Bulgaria's best developers for your distributed team. Timezone-friendly, communication-ready professionals.",
  },
  {
    title: "Contract Staffing",
    description: "Flexible engagement models for project-based needs. Scale your team up or down without long-term commitment.",
  },
  {
    title: "Tech Team Building",
    description: "Build entire engineering departments from scratch. From first hire to full team, we've got you covered.",
  },
]

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="services" className="bg-card px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 grid gap-8 md:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              What We Do
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Our Services
            </h2>
          </div>
          <div className="flex items-end">
            <p className="max-w-md text-muted-foreground leading-relaxed">
              We help brands find their voice through storytelling and branding. And we help creatives own theirs.
            </p>
          </div>
        </div>

        {/* Accordion List */}
        <div className="border-t-2 border-foreground">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="border-b-2 border-foreground"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-accent"
                aria-expanded={openIndex === index}
              >
                <span className="text-xl font-semibold text-foreground md:text-2xl">
                  {service.title}
                </span>
                <div className="flex h-10 w-10 items-center justify-center border-2 border-foreground">
                  {openIndex === index ? (
                    <Minus className="h-5 w-5 text-foreground" />
                  ) : (
                    <Plus className="h-5 w-5 text-foreground" />
                  )}
                </div>
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300",
                  openIndex === index ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
