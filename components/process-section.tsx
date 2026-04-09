"use client"

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We learn your culture, tech stack, and exactly who you need.",
  },
  {
    number: "02",
    title: "Search",
    description: "We tap our network of 10,000+ pre-vetted candidates.",
  },
  {
    number: "03",
    title: "Screen",
    description: "Technical assessments and culture fit. Only top 5% pass.",
  },
  {
    number: "04",
    title: "Present",
    description: "You get a shortlist of qualified candidates with detailed profiles.",
  },
  {
    number: "05",
    title: "Close",
    description: "We manage offers, negotiation, and onboarding support.",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-accent px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-20">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
            How It Works
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-accent-foreground md:text-6xl lg:text-7xl">
            THE PROCESS
          </h2>
        </div>

        {/* Process Steps Grid */}
        <div className="grid gap-px bg-accent-foreground/20 md:grid-cols-5">
          {steps.map((step) => (
            <div 
              key={step.number}
              className="group bg-accent p-6 transition-colors hover:bg-accent-foreground hover:text-accent md:p-8"
            >
              <span className="mb-4 block text-5xl font-bold text-accent-foreground/30 transition-colors group-hover:text-accent/30 md:text-6xl">
                {step.number}
              </span>
              <h3 className="mb-3 text-xl font-bold text-accent-foreground transition-colors group-hover:text-accent">
                {step.title}
              </h3>
              <p className="text-sm text-accent-foreground/80 leading-relaxed transition-colors group-hover:text-accent/80">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t-2 border-accent-foreground/20 pt-12 md:grid-cols-4">
          <Stat value="500+" label="Placements" />
          <Stat value="95%" label="Retention Rate" />
          <Stat value="14" label="Days Avg. Hire" />
          <Stat value="10+" label="Years Experience" />
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <span className="block text-4xl font-bold text-accent-foreground md:text-5xl">{value}</span>
      <span className="mt-2 block text-sm uppercase tracking-widest text-accent-foreground/70">{label}</span>
    </div>
  )
}
