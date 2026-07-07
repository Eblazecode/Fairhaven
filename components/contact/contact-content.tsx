"use client"

import { useState } from "react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { MapPin, Phone, Mail, Send, Clock } from "lucide-react"

export function ContactContent() {
  const { ref, isVisible } = useAnimateOnScroll(0.1)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="flex flex-col gap-8 lg:col-span-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Our Office
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Visit us at our Abuja headquarters or reach out via phone or
                email.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                  <MapPin className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Address</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Block A3, Ambassador Albert I Osakwe House
                    <br />
                    No 1473, Inner Block Street
                    <br />
                    Central Area, Abuja
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                  <Phone className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Phone</h3>
                  <a
                    href="tel:09021370097"
                    className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    09021370097
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                  <Mail className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Email</h3>
                  <a
                    href="mailto:contactfhmr@gmail.com"
                    className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    contactfhmr@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                  <Clock className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Business Hours
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Monday - Friday: 8:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the form below and our team will get back to you within
                24 hours.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-lg border border-accent/30 bg-accent/5 p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <Send className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {
                      "Thank you for reaching out. Our team will respond within 24 hours."
                    }
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        className="mt-2 w-full rounded border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        className="mt-2 w-full rounded border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className="mt-2 w-full rounded border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                        placeholder="08012345678"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        className="mt-2 w-full rounded border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      >
                        <option value="">Select a subject</option>
                        <option value="facility">Facility Management</option>
                        <option value="realestate">Real Estate</option>
                        <option value="solar">Solar Energy</option>
                        <option value="agriculture">Agricultural Inputs</option>
                        <option value="mining">Mining</option>
                        <option value="consultancy">Consultancy</option>
                        <option value="quote">Request a Quote</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      className="mt-2 w-full resize-none rounded border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      placeholder="Tell us about your project or inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 overflow-hidden rounded-lg border border-border">
          <iframe
            title="FHMR Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.0!2d7.489!3d9.058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDMnMjkuMCJOIDfCsDI5JzIwLjAiRQ!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
