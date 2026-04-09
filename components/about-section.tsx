"use client"

export function AboutSection() {
  return (
    <section id="about" className="bg-background px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Large Quote Block */}
        <div className="mb-24">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
            About Us
          </span>
          <blockquote className="mt-8 text-3xl font-semibold leading-snug text-foreground md:text-4xl lg:text-5xl">
            &ldquo;We don&apos;t just fill positions—we build careers and teams that last. 
            Real relationships, real results.&rdquo;
          </blockquote>
        </div>

        {/* Two Column Content */}
        <div className="grid gap-12 border-t-2 border-foreground pt-12 md:grid-cols-2 md:gap-20">
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Dedicated to Creativity, Culture & Growth
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Recruitment.bg is where companies and candidates come to define who they are, 
              sharpen their vision, and carve out what&apos;s next. We&apos;ve been doing this for over a decade, 
              and we&apos;re just getting started.
            </p>
          </div>
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Our Philosophy
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              We help companies find their people through culture and storytelling. 
              And we help candidates own their careers—because when life and work move in sync, 
              the best ideas don&apos;t just happen, they flow.
            </p>
          </div>
        </div>

        {/* Team / Location Block */}
        <div className="mt-24 border-2 border-foreground p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Location</span>
              <p className="mt-2 text-lg font-semibold text-foreground">Sofia, Bulgaria</p>
            </div>
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Founded</span>
              <p className="mt-2 text-lg font-semibold text-foreground">2014</p>
            </div>
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Focus</span>
              <p className="mt-2 text-lg font-semibold text-foreground">IT & Tech Recruitment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
