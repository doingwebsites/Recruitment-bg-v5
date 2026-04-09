"use client"

import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const footerLinks = {
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
  social: [
    { label: "LinkedIn", href: "https://linkedin.com/company/recruitment-bg" },
    { label: "Instagram", href: "#" },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Top Section - Newsletter */}
        <div className="mb-16 border-b-2 border-foreground pb-16">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">
                Newsletter
              </h3>
              <p className="mt-2 text-muted-foreground">
                Get valuable strategy, culture, and insights straight to your inbox.
              </p>
            </div>
            <form className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter email"
                className="h-12 flex-1 border-2 border-foreground bg-background px-4 text-foreground placeholder:text-muted-foreground"
              />
              <Button className="h-12 border-2 border-foreground bg-foreground px-8 text-xs font-bold uppercase tracking-widest text-background hover:bg-background hover:text-foreground">
                Submit
              </Button>
            </form>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Social
            </h4>
            <ul className="space-y-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="text-foreground">hello@recruitment.bg</li>
              <li className="text-foreground">Sofia, Bulgaria</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-6 border-t-2 border-foreground pt-8 md:flex-row">
          <Link href="/" className="text-sm font-bold uppercase tracking-tight text-foreground">
            Recruitment.bg
          </Link>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            Dedicated to Creativity, Culture & Growth
          </p>
        </div>

        {/* Large Brand Text */}
        <div className="mt-16 overflow-hidden">
          <h2 className="text-center text-[15vw] font-bold leading-none tracking-tighter text-muted/50 md:text-[12vw]">
            R.BG
          </h2>
        </div>
      </div>
    </footer>
  )
}
