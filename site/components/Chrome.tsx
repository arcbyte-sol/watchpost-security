"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { store } from "@/lib/fake";
import { NewsletterForm } from "./Forms";

export const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-paper">
    <span className="relative grid size-9 place-items-center rounded-lg bg-sig/10 ring-1 ring-sig/40">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3cf0a0" strokeWidth="2.2" strokeLinecap="round"><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z" /><circle cx="12" cy="11.5" r="3" /></svg>
    </span>
    Watchpost
  </Link>
);

const NAV = [["Solutions", "/#solutions"], ["How it works", "/#ai"], ["Plans", "/#plans"], ["Build a system", "/build"], ["Live demo", "/monitor"]];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 20);
    f(); addEventListener("scroll", f, { passive: true });
    const s = () => setUser(store.get<{ name: string } | null>("session", null)?.name ?? null);
    s(); addEventListener("watchpost:session", s);
    return () => { removeEventListener("scroll", f); removeEventListener("watchpost:session", s); };
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "bg-ink/85 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className={`max-lg:fixed max-lg:inset-x-0 max-lg:top-[72px] max-lg:flex-col max-lg:bg-ink max-lg:p-5 max-lg:shadow-xl lg:flex lg:gap-8 ${open ? "flex" : "max-lg:hidden"}`}>
          {NAV.map(([l, h]) => (
            <Link key={h} href={h} className={`py-2 text-sm font-medium text-paper/70 transition hover:text-sig ${path === h ? "!text-sig" : ""}`}>{l}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {user && (
            <Link href="/monitor" className="flex items-center gap-2 rounded-full bg-white/5 py-1 pl-1 pr-3 text-sm font-medium ring-1 ring-line max-sm:pr-1">
              <span className="grid size-7 place-items-center rounded-full bg-sig text-xs font-bold text-ink">{user.split(" ").map((w) => w[0]).join("")}</span>
              <span className="max-sm:hidden">{user.split(" ")[0]}</span>
            </Link>
          )}
          <Link href="/#survey" className="rounded-full bg-sig px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-sig-d max-sm:hidden">Free site survey</Link>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full lg:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/55">AI-verified video security for homes and businesses. Designed, installed and monitored 24/7 by our own team.</p>
          <p className="mt-5 font-mono text-xs text-paper/35">UL 827 CENTRAL STATION · SOC 2 TYPE II · LIC #ACO-7781</p>
        </div>
        <div>
          <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-sig">Product</h4>
          <ul className="space-y-2.5 text-sm text-paper/65">
            {[["Solutions", "/#solutions"], ["AI verification", "/#ai"], ["Plans", "/#plans"], ["Live demo", "/monitor"]].map(([l, h]) => <li key={h}><Link className="hover:text-sig" href={h}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-sig">Get started</h4>
          <ul className="space-y-2.5 text-sm text-paper/65">
            {[["Build a system", "/build"], ["Free site survey", "/#survey"], ["Case studies", "/#cases"], ["FAQ", "/#faq"]].map(([l, h]) => <li key={h}><Link className="hover:text-sig" href={h}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-sig">Security briefing</h4>
          <p className="mb-4 text-sm text-paper/55">Monthly tips, threat trends and product updates. No spam.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-xs text-paper/35 lg:px-8">
          <span>© 2026 Watchpost Security. A concept by Arcbyte Solutions. All customers and figures are illustrative.</span>
          <span>Monitoring center: Austin, TX · Phoenix, AZ</span>
        </div>
      </div>
    </footer>
  );
}
