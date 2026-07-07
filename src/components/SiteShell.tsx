"use client";

import Link from "next/link";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faChevronUp, faEnvelope, faLocationDot, faPhone, faTimes } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faLinkedinIn, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { useSettingsQuery } from "@/store/api";
import { publicPages } from "@/lib/resources";
import { SmartImage } from "./SmartImage";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [cookie, setCookie] = useState(() => (typeof window === "undefined" ? true : localStorage.getItem("fhmr_cookie") !== "ok"));
  const { data } = useSettingsQuery();
  const settings = data?.item;

  const acceptCookie = () => {
    localStorage.setItem("fhmr_cookie", "ok");
    setCookie(false);
  };

  return (
    <>
      <div className="hidden bg-navy text-white/80 md:block">
        <div className="container flex items-center justify-between py-3 text-xs">
          <div className="flex gap-5">
            <span><FontAwesomeIcon icon={faLocationDot} className="mr-2 text-softteal" />{settings?.address || "Central Area, Abuja"}</span>
            <span><FontAwesomeIcon icon={faPhone} className="mr-2 text-softteal" />{settings?.phone || "09021370097"}</span>
            <span><FontAwesomeIcon icon={faEnvelope} className="mr-2 text-softteal" />{settings?.email || "contactfhmr@gmail.com"}</span>
          </div>
          <div className="flex gap-4 text-white">
            <FontAwesomeIcon icon={faFacebookF} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faLinkedinIn} />
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 text-white shadow-[0_18px_40px_rgba(24,58,90,.12)] backdrop-blur-xl">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-16 items-center justify-center rounded-md bg-white p-1 shadow-lg shadow-black/10">
              <SmartImage src="/images/logo-enhanced.png" alt="Fair Haven Multi Resources logo" className="max-h-full max-w-full object-contain" width={160} height={112} />
            </div>
            <div>
              <div className="text-xl font-black">FHMR®</div>
              <div className="text-xs text-white/65">Fair Haven Multi Resources</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/78 lg:flex">
            {publicPages.map((item) => <Link key={item.href} href={item.href} className="hover:text-softteal">{item.label}</Link>)}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/book-appointment" className="hidden rounded-md bg-teal px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal/20 hover:bg-softteal md:inline-flex">
              <FontAwesomeIcon icon={faPhone} className="mr-2" /> Book Appointment
            </Link>
            <button className="grid h-11 w-11 place-items-center rounded-md border border-white/15 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              <FontAwesomeIcon icon={faBars} />
            </button>
          </div>
        </div>
      </header>
      <div className={`fixed inset-0 z-[70] bg-black/45 transition ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setOpen(false)} />
      <aside className={`fixed left-0 top-0 z-[75] h-full w-1/2 min-w-[290px] bg-navy p-6 text-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-16 items-center justify-center rounded-md bg-white p-1">
              <SmartImage src="/images/logo-enhanced.png" alt="Fair Haven Multi Resources logo" className="max-h-full max-w-full object-contain" width={160} height={112} />
            </div>
            <span className="text-xl font-black">FHMR®</span>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded border border-white/15" onClick={() => setOpen(false)} aria-label="Close menu"><FontAwesomeIcon icon={faTimes} /></button>
        </div>
        <nav className="grid gap-4 text-base font-semibold">
          {publicPages.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <Link href="/book-appointment" className="mt-4 rounded-md bg-teal px-4 py-3 text-center" onClick={() => setOpen(false)}>Book Appointment</Link>
        </nav>
      </aside>
      <main>{children}</main>
      <Footer settings={settings} />
      <a href={`https://wa.me/${settings?.whatsapp || "2349021370097"}`} className="whatsapp-pulse fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-2xl shadow-teal/30" aria-label="Chat on WhatsApp">
        <FontAwesomeIcon icon={faWhatsapp} />
      </a>
      <button onClick={() => scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-24 right-8 z-40 grid h-10 w-10 place-items-center rounded-full bg-navy text-white shadow-xl" aria-label="Scroll to top">
        <FontAwesomeIcon icon={faChevronUp} />
      </button>
      {cookie && (
        <div className="fixed bottom-6 left-1/2 z-50 w-[min(92%,560px)] -translate-x-1/2 rounded-lg border border-slate-200 bg-white p-4 shadow-2xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">We use cookies to improve site performance and understand page activity.</p>
            <button onClick={acceptCookie} className="rounded bg-navy px-4 py-2 text-sm font-bold text-white">Accept</button>
          </div>
        </div>
      )}
    </>
  );
}

function Footer({ settings }: { settings: any }) {
  return (
    <footer className="navy-grid bg-navy py-16 text-white">
      <div className="container grid gap-10 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-14 w-20 items-center justify-center rounded-md bg-white p-1.5">
              <SmartImage src="/images/logo-enhanced.png" alt="Fair Haven Multi Resources logo" className="max-h-full max-w-full object-contain" width={180} height={126} />
            </div>
            <div><b>FHMR®</b><p className="text-xs text-white/55">Fair Haven Multi Resources</p></div>
          </div>
          <p className="text-sm leading-7 text-white/65">{settings?.summary}</p>
        </div>
        <FooterLinks title="Quick Links" items={publicPages.slice(0, 6)} />
        <FooterLinks title="Services" items={[{ href: "/services/facility-management", label: "Facility Management" }, { href: "/services/real-estate", label: "Real Estate" }, { href: "/services/solar-energy", label: "Solar Energy" }, { href: "/services/agricultural-inputs", label: "Agriculture" }, { href: "/services/business-management-consultancy", label: "Consultancy" }]} />
        <div>
          <h3 className="mb-5 text-sm font-black uppercase tracking-[.15em] text-softteal">Contact</h3>
          <p className="text-sm leading-7 text-white/65">{settings?.address}</p>
          <p className="mt-3 text-sm text-white/65">{settings?.phone}</p>
          <p className="mt-3 text-sm text-white/65">{settings?.email}</p>
          <Link href="/admin/login" className="mt-5 inline-block text-sm text-softteal">Admin Login</Link>
        </div>
      </div>
      <div className="container mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:justify-between">
        <span>© 2017-2026 Fair Haven Multi Resources Limited (FHMR®). All rights reserved.</span>
        <span>Managed by {settings?.managedBy || "Alderwood Management"}</span>
      </div>
    </footer>
  );
}

function FooterLinks({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return <div><h3 className="mb-5 text-sm font-black uppercase tracking-[.15em] text-softteal">{title}</h3><div className="grid gap-3 text-sm text-white/65">{items.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div></div>;
}
