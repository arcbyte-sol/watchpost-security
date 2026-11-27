"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Feed from "./Feed";
import { EVENT, PLAN_FEATURES, SOLUTIONS, TESTIMONIALS } from "@/lib/data";
import { PLANS } from "@/lib/fake";

export function HeroConsole() {
  const [n, setN] = useState(3);
  useEffect(() => { const id = setInterval(() => setN((x) => (x + 1) % 5), 2400); return () => clearInterval(id); }, []);
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line shadow-[0_40px_120px_-30px_rgba(60,240,160,.25)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-xs">
          <span className="flex items-center gap-2 font-mono text-paper/60"><i className="size-2 rounded-full bg-sig" />4 cameras · all online</span>
          <span className="rounded-full bg-sig/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-sig">ARMED · AWAY</span>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1">
          <Feed scene="driveway" name="FRONT · DRIVEWAY" className="col-span-2 row-span-2 aspect-[16/9] h-full" />
          <Feed scene="gate" name="BACK GATE" compact className="aspect-[16/9]" />
          <Feed scene="backyard" name="YARD" compact className="aspect-[16/9]" />
        </div>
        <div className="grid grid-cols-4 gap-px border-t border-line bg-line text-center">
          {[["Events today", `${12 + n}`], ["Verified", "1"], ["False alarms", "0"], ["Response", "26s"]].map(([l, v]) => (
            <div key={l} className="bg-panel py-3"><p className="font-display text-lg font-bold">{v}</p><p className="text-[10px] uppercase tracking-wider text-paper/45">{l}</p></div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-10 -left-4 w-[280px] rounded-xl bg-paper p-4 text-ink shadow-2xl sm:-left-10">
        <div className="flex items-center gap-2 text-xs font-semibold text-alert"><span className="relative grid size-2.5 place-items-center"><i className="anim-ring absolute size-2.5 rounded-full bg-alert" /><i className="size-2 rounded-full bg-alert" /></span>VERIFIED ALERT · BACK GATE</div>
        <p className="mt-2 text-sm font-semibold">Unknown person at back gate</p>
        <p className="mt-0.5 text-xs text-mute">Agent Maya R. issued a talk-down · 12s</p>
        <div className="mt-3 flex gap-2"><span className="rounded-md bg-ink px-2.5 py-1.5 text-[11px] font-semibold text-paper">View clip</span><span className="rounded-md bg-fog px-2.5 py-1.5 text-[11px] font-semibold">Mark familiar</span></div>
      </div>
    </div>
  );
}

export function SolutionTabs() {
  const [i, setI] = useState(0);
  const s = SOLUTIONS[i];
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {SOLUTIONS.map((x, k) => (
          <button key={x.key} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${k === i ? "bg-sig text-ink" : "bg-panel text-paper/65 ring-1 ring-line hover:text-paper"}`}>{x.key}</button>
        ))}
      </div>
      <div key={s.key} className="anim-toast mt-8 grid overflow-hidden rounded-3xl bg-panel ring-1 ring-line lg:grid-cols-[1.2fr_1fr]">
        <Feed scene={s.scene} name={`${s.key.toUpperCase()} · CAM 01`} className="aspect-[16/9] lg:aspect-auto lg:h-full" />
        <div className="p-8 lg:p-10">
          <h3 className="font-display text-3xl font-semibold tracking-tight">{s.title}</h3>
          <p className="mt-4 leading-relaxed text-paper/65">{s.body}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {s.points.map((p) => <li key={p} className="flex items-center gap-2.5 text-sm"><span className="grid size-5 place-items-center rounded-full bg-sig/15 text-[11px] text-sig">✓</span>{p}</li>)}
          </ul>
          <Link href={`/build?type=${s.type}`} className="mt-8 inline-flex rounded-full bg-sig px-5 py-3 text-sm font-semibold text-ink hover:bg-sig-d">Build a {s.key.toLowerCase()} system →</Link>
        </div>
      </div>
    </div>
  );
}

export function EventReplay() {
  const [k, setK] = useState(0);
  useEffect(() => { const id = setInterval(() => setK((x) => (x + 1) % (EVENT.length + 2)), 1300); return () => clearInterval(id); }, []);
  const tone = { mute: "bg-mute", info: "bg-info", alert: "bg-alert", sig: "bg-sig" };
  return (
    <div className="rounded-3xl bg-panel p-6 ring-1 ring-line">
      <div className="flex items-center justify-between"><p className="font-mono text-xs uppercase tracking-widest text-paper/50">Incident replay · #A-20931</p><span className="font-mono text-xs text-sig">33s total</span></div>
      <ol className="mt-5 space-y-3">
        {EVENT.map(([t, x, c], i) => (
          <li key={t} className={`flex items-start gap-3 text-sm transition duration-500 ${i < k ? "opacity-100" : "opacity-20"}`}>
            <i className={`mt-1.5 size-2 shrink-0 rounded-full ${tone[c]}`} /><span className="font-mono text-xs text-paper/45">{t}</span><span>{x}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Plans() {
  const [yearly, setYearly] = useState(true);
  return (
    <div>
      <div className="mx-auto mb-10 flex w-fit items-center gap-1 rounded-full bg-panel p-1 ring-1 ring-line">
        {[["Monthly", false], ["Yearly · 2 months free", true]].map(([l, v]) => (
          <button key={l as string} onClick={() => setYearly(v as boolean)} aria-pressed={yearly === v} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${yearly === v ? "bg-sig text-ink" : "text-paper/60"}`}>{l}</button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((p) => {
          const hot = p.id === "smart";
          const price = yearly ? Math.round((p.monthly * 10) / 12) : p.monthly;
          return (
            <div key={p.id} className={`relative flex flex-col rounded-3xl p-8 ring-1 ${hot ? "bg-paper text-ink ring-sig" : "bg-panel ring-line"}`}>
              {hot && <span className="absolute -top-3 left-8 rounded-full bg-sig px-3 py-1 text-xs font-bold text-ink">Most popular</span>}
              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className={`mt-1 text-sm ${hot ? "text-mute" : "text-paper/50"}`}>{p.desc}</p>
              <p className="mt-6 font-display text-5xl font-bold tracking-tight">${price}<span className={`text-base font-medium ${hot ? "text-mute" : "text-paper/45"}`}>/mo</span></p>
              <p className={`mt-1 h-4 text-xs ${hot ? "text-mute" : "text-paper/40"}`}>{p.monthly && yearly ? `$${p.monthly * 10} billed yearly` : ""}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {PLAN_FEATURES[p.id].map((f) => <li key={f} className="flex gap-2.5"><span className={hot ? "text-sig-d" : "text-sig"}>✓</span>{f}</li>)}
              </ul>
              <Link href={`/build?plan=${p.id}`} className={`mt-8 rounded-full py-3 text-center text-sm font-semibold ${hot ? "bg-ink text-paper hover:bg-panel-2" : "ring-1 ring-line hover:ring-sig"}`}>Choose {p.name}</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 7000); return () => clearInterval(id); }, []);
  const t = TESTIMONIALS[i];
  return (
    <div>
      <blockquote key={i} className="anim-toast font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl">“{t.quote}”</blockquote>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-sig/15 font-display font-bold text-sig ring-1 ring-sig/40">{t.name.split(" ").map((w) => w[0]).join("")}</span>
          <div><p className="font-semibold">{t.name}</p><p className="text-sm text-paper/50">{t.role}</p></div>
        </div>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, k) => <button key={k} aria-label={`Testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-10 bg-sig" : "w-2 bg-paper/25"}`} />)}
        </div>
      </div>
    </div>
  );
}
