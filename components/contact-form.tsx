"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { contactFormSchema, type ContactFormData } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Form submitted:", data)
    setIsSubmitting(false)
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="bg-secondary px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 grid gap-8 md:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              Contact
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Ready to experience our services?
            </h2>
            <p className="mt-4 text-xl text-foreground">Let&apos;s start planning.</p>
          </div>
          <div className="flex items-end">
            <p className="max-w-md text-muted-foreground leading-relaxed">
              Are you a company seeking creative services, a candidate looking to scale, 
              or simply inspired by what we&apos;re building? Let&apos;s connect.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="border-2 border-foreground bg-card p-8 md:p-12">
          {isSubmitted ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center border-2 border-foreground bg-accent">
                <Check className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-foreground">Message sent!</h3>
              <p className="text-muted-foreground">We&apos;ll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    First Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="John"
                    {...register("name")}
                    className={cn(
                      "h-14 border-2 border-foreground bg-background px-4 text-foreground placeholder:text-muted-foreground focus:ring-0 focus:ring-offset-0",
                      errors.name && "border-destructive"
                    )}
                    aria-invalid={errors.name ? "true" : "false"}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Organization
                  </Label>
                  <Input
                    id="company"
                    placeholder="Acme Inc."
                    {...register("company")}
                    className="h-14 border-2 border-foreground bg-background px-4 text-foreground placeholder:text-muted-foreground focus:ring-0 focus:ring-offset-0"
                  />
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    {...register("email")}
                    className={cn(
                      "h-14 border-2 border-foreground bg-background px-4 text-foreground placeholder:text-muted-foreground focus:ring-0 focus:ring-offset-0",
                      errors.email && "border-destructive"
                    )}
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Role
                  </Label>
                  <Input
                    id="role"
                    placeholder="Hiring Manager"
                    className="h-14 border-2 border-foreground bg-background px-4 text-foreground placeholder:text-muted-foreground focus:ring-0 focus:ring-offset-0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your hiring needs or career goals..."
                  rows={5}
                  {...register("message")}
                  className={cn(
                    "border-2 border-foreground bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-0 focus:ring-offset-0",
                    errors.message && "border-destructive"
                  )}
                  aria-invalid={errors.message ? "true" : "false"}
                />
                {errors.message && (
                  <p className="text-sm text-destructive">{errors.message.message}</p>
                )}
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="h-14 w-full border-2 border-foreground bg-foreground text-sm font-bold uppercase tracking-widest text-background transition-all hover:bg-background hover:text-foreground md:w-auto md:px-16"
              >
                {isSubmitting ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Sending...
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
