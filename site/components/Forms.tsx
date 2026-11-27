"use client";
import { useState } from "react";
import { isEmail, ref, store, wait } from "@/lib/fake";
import { Btn, Field, inputCls, useToast } from "./ui";

export function NewsletterForm() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState(false);
  return (
    <form noValidate className="flex gap-2" onSubmit={async (e) => {
      e.preventDefault();
      if (!isEmail(email)) { setBad(true); toast({ type: "err", title: "Please enter a valid email" }); return; }
      setBad(false);
      const list = store.get<string[]>("newsletter", []);
      if (list.includes(email.toLowerCase())) { toast({ type: "info", title: "You're already subscribed", sub: email }); return; }
      setBusy(true); await wait(1100); setBusy(false);
      store.set("newsletter", [...list, email.toLowerCase()]);
      setEmail(""); toast({ type: "ok", title: "Subscribed!", sub: "Check your inbox to confirm your subscription." });
    }}>
      <input aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputCls(true, bad) + " !rounded-full !py-2.5"} />
      <Btn loading={busy} className="shrink-0 !px-4 !py-2.5">{busy ? "" : "Join"}</Btn>
    </form>
  );
}

const TYPES = ["Home", "Business / office", "Retail store", "Warehouse / industrial", "School / healthcare"];
const BUDGETS = ["1–4 cameras", "5–12 cameras", "13–40 cameras", "40+ cameras", "Not sure yet"];

export function ConsultForm({ dark = true, preset }: { dark?: boolean; preset?: string }) {
  const toast = useToast();
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", type: preset ?? "Home", budget: BUDGETS[1], msg: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (f.name.trim().length < 2) x.name = "Please enter your name";
    if (!isEmail(f.email)) x.email = "Enter a valid email address";
    if (f.msg.trim().length < 20) x.msg = "Tell us a little more (min. 20 characters)";
    setErr(x);
    if (Object.keys(x).length) { toast({ type: "err", title: "Please check the highlighted fields" }); return; }
    setBusy(true); await wait(1700); setBusy(false);
    const id = ref("WP");
    store.set("leads", [...store.get<unknown[]>("leads", []), { ...f, id, at: Date.now() }]);
    setDone(id);
    toast({ type: "ok", title: "Request sent successfully!", sub: `Thanks ${f.name.split(" ")[0]}, a security specialist will call you within 2 hours.` });
  }

  if (done) return (
    <div className={`rounded-2xl p-8 text-center ${dark ? "bg-panel text-paper" : "bg-white"}`}>
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-sig text-2xl font-bold text-ink">✓</div>
      <h3 className="mt-5 font-display text-2xl font-bold">Site survey booked</h3>
      <p className="mt-2 opacity-70">Reference <b className="font-mono">{done}</b>. We&apos;ve emailed a copy to {f.email}.</p>
      <ol className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm opacity-80">
        <li>1. A specialist calls you within 2 hours</li>
        <li>2. Free on-site risk survey</li>
        <li>3. Custom coverage plan & fixed quote</li>
      </ol>
      <Btn variant="ghost" className="mt-6" onClick={() => { setDone(null); setF({ ...f, msg: "" }); }}>Send another request</Btn>
    </div>
  );

  return (
    <form noValidate onSubmit={submit} className={`grid gap-4 rounded-2xl p-6 sm:grid-cols-2 sm:p-8 ${dark ? "bg-panel text-paper ring-1 ring-line" : "bg-white shadow-xl"}`}>
      <Field label="Full name" error={err.name}><input className={inputCls(dark, !!err.name)} value={f.name} onChange={set("name")} placeholder="Sam Rivera" /></Field>
      <Field label="Work email" error={err.email}><input className={inputCls(dark, !!err.email)} value={f.email} onChange={set("email")} placeholder="sam@company.com" /></Field>
      <Field label="Phone (optional)"><input className={inputCls(dark)} value={f.phone} onChange={set("phone")} placeholder="(512) 555-0142" /></Field>
      <Field label="Property address (optional)"><input className={inputCls(dark)} value={f.company} onChange={set("company")} placeholder="Street, city" /></Field>
      <Field label="Property type"><select className={inputCls(dark)} value={f.type} onChange={set("type")}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
      <Field label="System size"><select className={inputCls(dark)} value={f.budget} onChange={set("budget")}>{BUDGETS.map((t) => <option key={t}>{t}</option>)}</select></Field>
      <div className="sm:col-span-2"><Field label="What do you want to protect?" error={err.msg}><textarea rows={4} className={inputCls(dark, !!err.msg)} value={f.msg} onChange={set("msg")} placeholder="Entrances, parking, stock room, past incidents, existing cameras…" /></Field></div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-xs opacity-55">🔒 Your details stay private. No spam, ever.</p>
        <Btn loading={busy} type="submit">{busy ? "Sending…" : "Book free site survey →"}</Btn>
      </div>
    </form>
  );
}
