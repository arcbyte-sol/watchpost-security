"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Btn, Eyebrow, Field, inputCls, useToast } from "@/components/ui";
import { DEVICES, PLANS, PROPERTY, isEmail, money, quote, ref, store, wait, type PlanId, type Property } from "@/lib/fake";

const RECOMMEND: Record<Property, Record<string, number>> = {
  home: { turret: 3, doorbell: 1, sensor: 4 },
  business: { turret: 6, ptz: 1, doorbell: 1, sensor: 6 },
  retail: { turret: 5, ptz: 1, lpr: 1, sensor: 4 },
  industrial: { turret: 6, ptz: 2, thermal: 2, lpr: 1 },
};
const ICON: Record<string, string> = { turret: "◉", ptz: "⟳", doorbell: "⌂", thermal: "♨", lpr: "▭", sensor: "▮" };
const SLOTS = ["8–10 am", "10–12 pm", "1–3 pm", "3–5 pm"];

function nextDays() {
  const out: Date[] = []; const d = new Date();
  while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
  return out;
}

export default function Build() {
  const toast = useToast();
  const [property, setProperty] = useState<Property>("home");
  const [qty, setQty] = useState<Record<string, number>>(RECOMMEND.home);
  const [plan, setPlan] = useState<PlanId>("smart");
  const [finance, setFinance] = useState(false);
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<null | { id: string; date: string; slot: string; tech: string }>(null);

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const t = p.get("type") as Property | null;
    if (t && t in PROPERTY) { setProperty(t); setQty(RECOMMEND[t]); }
    const pl = p.get("plan") as PlanId | null;
    if (pl && PLANS.some((x) => x.id === pl)) setPlan(pl);
    setDays(nextDays());
  }, []);

  const q = useMemo(() => quote(qty, plan, property), [qty, plan, property]);
  // pseudo-random but stable "booked" slots per day
  const taken = (d: number, s: number) => (d * 7 + s * 3) % 5 === 0;
  const bump = (id: string, n: number) => setQty({ ...qty, [id]: Math.max(0, Math.min(40, (qty[id] ?? 0) + n)) });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (q.units === 0) x.units = "Add at least one device";
    if (!slot) x.slot = "Pick an installation slot";
    if (f.name.trim().length < 2) x.name = "Enter your name";
    if (!isEmail(f.email)) x.email = "Enter a valid email";
    if (f.address.trim().length < 6) x.address = "Enter the installation address";
    setErr(x);
    if (Object.keys(x).length) { toast({ type: "err", title: "Almost there", sub: Object.values(x)[0] }); return; }
    setBusy(true); await wait(1900); setBusy(false);
    const o = { id: ref("ORD"), date: days[day].toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }), slot: slot!, tech: "Diego M." };
    store.set("orders", [...store.get<unknown[]>("orders", []), { ...o, qty, plan, property, total: q.today }]);
    setOrder(o);
    scrollTo({ top: 0, behavior: "smooth" });
    toast({ type: "ok", title: "Installation booked!", sub: `Order ${o.id} confirmed. Check your email.` });
  }

  if (order) return (
    <section className="glow min-h-screen px-5 pb-24 pt-32">
      <div className="anim-toast mx-auto max-w-2xl rounded-3xl bg-panel p-8 text-center ring-1 ring-line sm:p-12">
        <div className="relative mx-auto grid size-20 place-items-center"><i className="anim-ring absolute size-16 rounded-full bg-sig/40" /><span className="relative grid size-16 place-items-center rounded-full bg-sig text-3xl font-bold text-ink">✓</span></div>
        <h1 className="mt-6 font-display text-3xl font-semibold">You&apos;re protected soon, {f.name.split(" ")[0]}.</h1>
        <p className="mt-2 text-paper/55">Order <b className="font-mono text-sig">{order.id}</b> · confirmation sent to {f.email}</p>
        <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
          {[["Installation", `${order.date}, ${order.slot}`], ["Technician", `${order.tech} · certified installer`], ["System", `${q.units} devices · ${q.coverage}% coverage`], ["Plan", `${PLANS.find((p) => p.id === plan)!.name} · $${q.monthly}/mo`]].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-panel-2 p-4"><p className="text-xs uppercase tracking-wider text-paper/45">{l}</p><p className="mt-1 font-medium">{v}</p></div>
          ))}
        </div>
        <p className="mt-6 text-sm text-paper/50">Due at installation: <b className="text-paper">{finance ? `${money(q.today / 24)}/mo for 24 months` : money(q.today)}</b>. Nothing is charged today.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn variant="ghost" onClick={() => toast({ type: "ok", title: "Added to your calendar", sub: `Watchpost installation · ${order.date}` })}>＋ Add to calendar</Btn>
          <Link href="/monitor" className="rounded-full bg-sig px-5 py-3 text-sm font-semibold text-ink hover:bg-sig-d">Preview your dashboard →</Link>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <section className="glow pt-[72px]">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 lg:px-8">
          <Eyebrow dark>System builder</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">Design your security system in 3 minutes.</h1>
          <p className="mt-4 max-w-xl text-paper/55">Choose your devices, see your coverage live and book a certified installer. Nothing to pay today.</p>
        </div>
      </section>

      <form noValidate onSubmit={submit} className="mx-auto grid max-w-7xl gap-8 px-5 pb-24 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="space-y-8">
          {/* 1 property */}
          <div className="rounded-3xl bg-panel p-6 ring-1 ring-line sm:p-8">
            <h2 className="font-display text-xl font-semibold"><span className="mr-2 font-mono text-sm text-sig">01</span>Property type</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(Object.keys(PROPERTY) as Property[]).map((k) => (
                <button type="button" key={k} aria-pressed={property === k} onClick={() => { setProperty(k); setQty(RECOMMEND[k]); }}
                  className={`rounded-2xl p-4 text-left ring-2 transition ${property === k ? "bg-sig/10 ring-sig" : "bg-panel-2 ring-transparent hover:ring-line"}`}>
                  <p className="font-semibold">{PROPERTY[k].label}</p><p className="mt-1 text-xs text-paper/45">~{PROPERTY[k].entries} entry points</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2 devices */}
          <div className="rounded-3xl bg-panel p-6 ring-1 ring-line sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold"><span className="mr-2 font-mono text-sm text-sig">02</span>Devices</h2>
              <button type="button" onClick={() => { setQty(RECOMMEND[property]); toast({ type: "info", title: "Recommended kit applied", sub: `Tuned for a typical ${PROPERTY[property].label.toLowerCase()}` }); }} className="text-sm font-semibold text-sig hover:underline">✦ Use AI-recommended kit</button>
            </div>
            <div className="mt-5 divide-y divide-line">
              {DEVICES.map((d) => (
                <div key={d.id} className="flex items-center gap-4 py-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-panel-2 text-xl text-sig">{ICON[d.id]}</span>
                  <div className="min-w-0 flex-1"><p className="font-semibold">{d.name}</p><p className="truncate text-xs text-paper/45">{d.spec}</p></div>
                  <p className="hidden w-20 text-right font-mono text-sm text-paper/70 sm:block">{money(d.price)}</p>
                  <div className="flex items-center rounded-full bg-panel-2 ring-1 ring-line">
                    <button type="button" aria-label={`Remove ${d.name}`} onClick={() => bump(d.id, -1)} className="grid size-9 place-items-center rounded-full hover:text-sig">−</button>
                    <span className="w-7 text-center font-mono text-sm" aria-live="polite">{qty[d.id] ?? 0}</span>
                    <button type="button" aria-label={`Add ${d.name}`} onClick={() => bump(d.id, 1)} className="grid size-9 place-items-center rounded-full hover:text-sig">+</button>
                  </div>
                </div>
              ))}
            </div>
            {err.units && <p className="mt-2 text-sm text-alert">{err.units}</p>}
          </div>

          {/* 3 plan */}
          <div className="rounded-3xl bg-panel p-6 ring-1 ring-line sm:p-8">
            <h2 className="font-display text-xl font-semibold"><span className="mr-2 font-mono text-sm text-sig">03</span>Monitoring plan</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {PLANS.map((p) => (
                <button type="button" key={p.id} aria-pressed={plan === p.id} onClick={() => setPlan(p.id)} className={`rounded-2xl p-5 text-left ring-2 transition ${plan === p.id ? "bg-sig/10 ring-sig" : "bg-panel-2 ring-transparent hover:ring-line"}`}>
                  <p className="font-semibold">{p.name}</p><p className="mt-1 font-display text-2xl font-bold">${p.monthly}<span className="text-sm font-normal text-paper/45">/mo</span></p><p className="mt-1 text-xs text-paper/45">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 4 install */}
          <div className="rounded-3xl bg-panel p-6 ring-1 ring-line sm:p-8">
            <h2 className="font-display text-xl font-semibold"><span className="mr-2 font-mono text-sm text-sig">04</span>Book installation</h2>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {days.map((d, i) => (
                <button type="button" key={i} onClick={() => { setDay(i); setSlot(null); }} aria-pressed={day === i} className={`min-w-[74px] rounded-xl px-3 py-3 text-center ring-2 transition ${day === i ? "bg-sig/10 ring-sig" : "bg-panel-2 ring-transparent"}`}>
                  <p className="text-xs text-paper/50">{d.toLocaleDateString("en-US", { weekday: "short" })}</p><p className="font-display text-lg font-bold">{d.getDate()}</p>
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SLOTS.map((s, i) => (
                <button type="button" key={s} disabled={taken(day, i)} onClick={() => setSlot(s)} aria-pressed={slot === s}
                  className={`slot rounded-xl px-3 py-3 text-sm font-semibold ring-1 transition disabled:cursor-not-allowed disabled:opacity-30 disabled:line-through ${slot === s ? "bg-sig text-ink ring-sig" : "ring-line hover:ring-sig"}`}>{s}</button>
              ))}
            </div>
            {err.slot && <p className="mt-2 text-sm text-alert">{err.slot}</p>}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={err.name}><input id="o-name" className={inputCls(true, !!err.name)} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Sam Rivera" /></Field>
              <Field label="Email" error={err.email}><input id="o-email" className={inputCls(true, !!err.email)} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="sam@email.com" /></Field>
              <Field label="Phone (optional)"><input className={inputCls(true)} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="(512) 555-0142" /></Field>
              <Field label="Installation address" error={err.address}><input id="o-addr" className={inputCls(true, !!err.address)} value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} placeholder="1200 Oak Ridge Dr, Austin TX" /></Field>
            </div>
          </div>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl bg-paper p-6 text-ink shadow-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-mute">Your system</p>
            <div className="mt-4">
              <div className="flex justify-between text-sm"><span className="font-semibold">Coverage</span><span className="font-mono font-semibold">{q.coverage}%</span></div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-fog"><div className={`h-full rounded-full transition-all duration-500 ${q.coverage >= 90 ? "bg-sig-d" : q.coverage >= 60 ? "bg-info" : "bg-alert"}`} style={{ width: `${q.coverage}%` }} /></div>
              <p className="mt-1.5 text-xs text-mute">{q.coverage >= 90 ? "Excellent: every entry point covered" : q.coverage >= 60 ? "Good: consider covering the back entrances" : "Gaps detected: add more cameras"}</p>
            </div>
            <ul className="mt-5 space-y-2 border-t border-fog pt-4 text-sm">
              {DEVICES.filter((d) => qty[d.id]).map((d) => <li key={d.id} className="flex justify-between"><span>{qty[d.id]}× {d.name}</span><span className="font-mono">{money(d.price * qty[d.id])}</span></li>)}
              {q.units === 0 && <li className="text-mute">No devices yet</li>}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-fog pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-mute">Hardware</dt><dd className="font-mono">{money(q.hardware)}</dd></div>
              <div className="flex justify-between"><dt className="text-mute">Pro installation</dt><dd className="font-mono">{money(q.install)}</dd></div>
              <div className="flex justify-between"><dt className="text-mute">Monitoring</dt><dd className="font-mono">${q.monthly}/mo</dd></div>
            </dl>
            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl bg-fog/70 p-3 text-sm">
              <span><b>Spread over 24 months</b><br /><span className="text-xs text-mute">0% APR, subject to approval</span></span>
              <input type="checkbox" checked={finance} onChange={(e) => setFinance(e.target.checked)} className="size-5 accent-[#22d487]" />
            </label>
            <div className="mt-4 flex items-end justify-between border-t border-fog pt-4">
              <span className="text-sm text-mute">Due at install</span>
              <span className="font-display text-3xl font-bold">{finance ? `${money(q.today / 24)}/mo` : money(q.today)}</span>
            </div>
            <Btn type="submit" loading={busy} variant="dark" className="mt-5 w-full !py-3.5">{busy ? "Booking your installer…" : "Book installation · $0 today"}</Btn>
            <p className="mt-3 text-center text-xs text-mute">🔒 No card needed now. Pay after installation.</p>
          </div>
        </aside>
      </form>
    </>
  );
}
