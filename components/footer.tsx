import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
]

const serviceLinks = [
  { href: "/services#facility-management", label: "Facility Management" },
  { href: "/services#real-estate", label: "Real Estate" },
  { href: "/services#solar-energy", label: "Solar Energy" },
  { href: "/services#agriculture", label: "Agriculture" },
  { href: "/services#consultancy", label: "Consultancy" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-accent">
                <span className="text-lg font-bold text-accent-foreground">F</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-wide">{"FHMR\u00AE"}</span>
                <span className="text-[10px] tracking-wider text-primary-foreground/60">
                  Fair Haven Multi Resources
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Delivering excellence across industries since 2017. A diversified
              business group providing world-class services across Nigeria and
              beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              Contact
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/70">
                  Block A3, Ambassador Albert I Osakwe House, No 1473, Inner
                  Block Street, Central Area, Abuja
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="tel:09021370097"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                >
                  09021370097
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="mailto:contactfhmr@gmail.com"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                >
                  contactfhmr@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-primary-foreground/50">
            {"© 2017\u20132026 Fair Haven Multi Resources Limited (FHMR\u00AE). All rights reserved."}
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-primary-foreground/50 cursor-default">
              Privacy Policy
            </span>
            <span className="text-xs text-primary-foreground/50 cursor-default">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
