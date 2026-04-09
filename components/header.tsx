"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "(SERVICES)", href: "#services" },
  { label: "(PROCESS)", href: "#process" },
  { label: "(ABOUT)", href: "#about" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b-2 border-foreground bg-background">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link 
          href="/" 
          className="text-sm font-bold uppercase tracking-tight text-foreground"
        >
          Recruitment.bg
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-12 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Button 
          className="hidden border-2 border-foreground bg-foreground px-6 py-2 text-xs font-bold uppercase tracking-widest text-background transition-all hover:bg-background hover:text-foreground md:inline-flex"
        >
          Contact
        </Button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t-2 border-foreground bg-background md:hidden">
          <div className="flex flex-col p-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-foreground/20 py-4 text-sm font-medium uppercase tracking-widest text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Button 
              className="mt-6 w-full border-2 border-foreground bg-foreground text-xs font-bold uppercase tracking-widest text-background hover:bg-background hover:text-foreground"
            >
              Contact
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
