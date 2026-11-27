import Link from "next/link";
import Feed from "@/components/Feed";
import { ConsultForm } from "@/components/Forms";
import { EventReplay, HeroConsole, Plans, SolutionTabs, Testimonials } from "@/components/Home";
import { CountUp, Eyebrow, Reveal } from "@/components/ui";
import { CASES, FAQ, STEPS } from "@/lib/data";

const WORKS = ["UL 827 listed", "SOC 2 Type II", "Matter", "Z-Wave", "ONVIF", "RTSP", "4G failover", "End-to-end encrypted", "NDAA compliant"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="glow relative overflow-hidden pt-[72px]">
        <div className="dots absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-14 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:pb-32 lg:pt-20">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-sig/10 px-3 py-1.5 text-xs font-semibold text-sig ring-1 ring-sig/30"><i className="anim-blink size-1.5 rounded-full bg-sig" />Live: 48,210 properties protected right now</p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              See everything.<br /><span className="bg-gradient-to-r from-sig to-info bg-clip-text text-transparent">Stop threats first.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/60">
              AI cameras that know the difference between a burglar and a raccoon, and real people who verify every alert and respond in under 30 seconds.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/build" className="rounded-full bg-sig px-6 py-3.5 font-semibold text-ink transition hover:bg-sig-d">Build your system</Link>
              <Link href="/monitor" className="flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold ring-1 ring-line transition hover:ring-sig"><span className="text-sig">▶</span> Try the live dashboard</Link>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
              {[["26s", "verified response"], ["94%", "fewer false alarms"], ["4.9★", "2,300+ reviews"]].map(([v, l]) => <div key={l}><p className="font-display text-2xl font-bold">{v}</p><p className="text-xs text-paper/45">{l}</p></div>)}
            </div>
          </div>
          <HeroConsole />
        </div>
        <div className="relative border-y border-line bg-panel/60 py-4">
          <div className="flex overflow-hidden">
            <div className="anim-marquee flex shrink-0 gap-12 pr-12">
              {[...WORKS, ...WORKS].map((c, i) => <span key={i} className="flex items-center gap-3 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-paper/45"><i className="size-1.5 rounded-full bg-sig/70" />{c}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-20 lg:grid-cols-4 lg:px-8">
        {[[48, "", "K+", 0, "properties protected"], [26, "", "s", 0, "average verified response"], [94, "", "%", 0, "fewer false alarms vs. motion-only"], [99.99, "", "%", 2, "platform uptime"]].map(([n, p, s, d, l], k) => (
          <Reveal key={l as string} delay={k * 90} className="rounded-2xl bg-panel p-6 ring-1 ring-line">
            <p className="font-display text-4xl font-bold tracking-tight text-sig sm:text-5xl"><CountUp to={n as number} prefix={p as string} suffix={s as string} decimals={d as number} /></p>
            <p className="mt-2 text-sm text-paper/50">{l}</p>
          </Reveal>
        ))}
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div><Eyebrow dark>Solutions</Eyebrow><h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">One platform for every property you protect.</h2></div>
          <p className="max-w-sm text-paper/55">Homes, offices, stores and industrial sites. The same intelligent platform, tuned to your risks.</p>
        </Reveal>
        <Reveal><SolutionTabs /></Reveal>
      </section>

      {/* AI PIPELINE */}
      <section id="ai" className="scroll-mt-20 relative py-24">
        <div className="glow absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="text-center"><Eyebrow dark>How it works</Eyebrow><h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">From motion to verified response in 26 seconds.</h2></Reveal>
          <div className="relative mt-14 grid gap-5 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-[34px] hidden h-px bg-gradient-to-r from-sig/0 via-sig/60 to-sig/0 md:block" />
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 120} className="relative rounded-2xl bg-panel p-6 ring-1 ring-line">
                <span className="relative grid size-11 place-items-center rounded-full bg-ink font-mono text-sm font-semibold text-sig ring-1 ring-sig/50">0{i + 1}</span>
                <h3 className="mt-5 font-display text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/55">{s.d}</p>
                <p className="mt-4 font-mono text-xs text-sig">T+{s.k}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <Reveal><Feed scene="gate" name="BACK GATE · THERMAL" alert className="aspect-[16/9] rounded-3xl" /></Reveal>
            <Reveal delay={120}><EventReplay /></Reveal>
          </div>
        </div>
      </section>

      {/* CASES */}
      <section id="cases" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal className="mb-10"><Eyebrow dark>Case studies</Eyebrow><h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Results you can measure.</h2></Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.name} delay={i * 100} className="overflow-hidden rounded-3xl bg-panel ring-1 ring-line">
              <Feed scene={c.scene} name={c.name.toUpperCase()} compact className="aspect-[16/10]" />
              <div className="p-6">
                <p className="font-mono text-xs text-paper/45">{c.sector}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{c.name}</h3>
                <p className="mt-3 text-sm text-paper/60">“{c.quote}”</p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-5">
                  {c.stats.map(([v, l]) => <div key={l}><p className="font-display text-lg font-bold text-sig">{v}</p><p className="text-[11px] leading-tight text-paper/45">{l}</p></div>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="scroll-mt-20 border-y border-line bg-panel/40 py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal className="mb-10 text-center"><Eyebrow dark>Monitoring plans</Eyebrow><h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Simple plans. No contracts.</h2><p className="mx-auto mt-4 max-w-lg text-paper/55">Cancel anytime. Hardware is yours either way. Every plan includes the AI and the app.</p></Reveal>
          <Reveal><Plans /></Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8"><Eyebrow dark>Customer stories</Eyebrow><Testimonials /></section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <Reveal><Eyebrow dark>FAQ</Eyebrow><h2 className="font-display text-4xl font-semibold tracking-tight">Questions, answered.</h2><p className="mt-4 text-paper/55">Still unsure? Book a free site survey and ask a specialist.</p></Reveal>
        <div className="space-y-3">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group rounded-2xl bg-panel px-6 py-5 ring-1 ring-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium">{q}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-panel-2 transition group-open:rotate-45 group-open:bg-sig group-open:text-ink">+</span></summary>
              <p className="mt-3 leading-relaxed text-paper/60">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* SURVEY */}
      <section id="survey" className="scroll-mt-20 relative py-24">
        <div className="glow absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <Reveal>
            <Eyebrow dark>Free site survey</Eyebrow>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Find your blind spots before someone else does.</h2>
            <p className="mt-6 max-w-md text-paper/55">A certified specialist walks your property, maps every risk and gives you a fixed-price coverage plan. Free, with no obligation.</p>
            <div className="mt-10 space-y-5">
              {[["24/7 monitoring centre", "(512) 555-0177"], ["Sales & surveys", "Mon–Sat · 8am–8pm"], ["Email", "hello@watchpost.security"]].map(([l, v]) => (
                <div key={l} className="border-l-2 border-sig pl-4"><p className="font-mono text-xs uppercase tracking-widest text-paper/40">{l}</p><p className="mt-1 font-medium">{v}</p></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}><ConsultForm /></Reveal>
        </div>
      </section>
    </>
  );
}
