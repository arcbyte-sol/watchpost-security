"use client";
import { useEffect, useRef, useState } from "react";
import Feed, { type Scene } from "@/components/Feed";
import { Btn, Field, inputCls, useToast } from "@/components/ui";
import { isEmail, store, wait } from "@/lib/fake";

type Session = { name: string; email: string };
type Mode = "disarmed" | "home" | "away";
type Ev = { id: number; t: string; cam: string; text: string; kind: "person" | "vehicle" | "alert" | "info" };

const DEMO = { name: "Sam Rivera", email: "sam@riverahome.com" };
const CAMS: { id: string; scene: Scene; name: string; battery: number | null; signal: number }[] = [
  { id: "c1", scene: "driveway", name: "FRONT · DRIVEWAY", battery: null, signal: 96 },
  { id: "c2", scene: "gate", name: "BACK GATE", battery: 82, signal: 88 },
  { id: "c3", scene: "backyard", name: "BACKYARD", battery: 64, signal: 79 },
  { id: "c4", scene: "parking", name: "STREET · LPR", battery: null, signal: 92 },
  { id: "c5", scene: "lobby", name: "OFFICE · LOBBY", battery: null, signal: 99 },
  { id: "c6", scene: "dock", name: "WORKSHOP · DOOR", battery: 41, signal: 71 },
];
const POOL: Omit<Ev, "id" | "t">[] = [
  { cam: "FRONT · DRIVEWAY", text: "Familiar face: Alex (family)", kind: "person" },
  { cam: "STREET · LPR", text: "Plate 7KDX-482 read · known vehicle", kind: "vehicle" },
  { cam: "BACKYARD", text: "Animal detected · ignored", kind: "info" },
  { cam: "FRONT · DRIVEWAY", text: "Package delivered at front door", kind: "person" },
  { cam: "OFFICE · LOBBY", text: "Visitor badge matched · R. Chen", kind: "person" },
  { cam: "STREET · LPR", text: "Unknown vehicle loitering 3 min", kind: "vehicle" },
];
const now = () => new Date().toLocaleTimeString("en-GB");

export default function Monitor() {
  const [s, setS] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setS(store.get<Session | null>("session", null)); setReady(true); }, []);
  const set = (v: Session | null) => { if (v) store.set("session", v); else store.del("session"); setS(v); dispatchEvent(new Event("watchpost:session")); };
  if (!ready) return <div className="min-h-screen" />;
  return s ? <Console s={s} out={() => set(null)} /> : <Login onIn={set} />;
}

function Login({ onIn }: { onIn: (s: Session) => void }) {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isEmail(email) || pw.length < 6) { setErr("Enter a valid email and a password of at least 6 characters."); return; }
    setErr(""); setBusy(true); await wait(1500); setBusy(false);
    // demo only: the password is never stored or sent anywhere
    const name = email === DEMO.email ? DEMO.name : email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    toast({ type: "ok", title: `Welcome back, ${name.split(" ")[0]}`, sub: "Encrypted session started · 2FA verified" });
    onIn({ name, email });
  }
  return (
    <section className="glow grid min-h-screen pt-[72px] lg:grid-cols-2">
      <div className="hidden grid-cols-2 gap-1 self-center p-8 lg:grid">
        {CAMS.slice(0, 4).map((c) => <Feed key={c.id} scene={c.scene} name={c.name} compact className="aspect-[16/10] rounded-xl" />)}
      </div>
      <div className="grid place-items-center px-5 py-16">
        <form noValidate onSubmit={submit} className="w-full max-w-md rounded-3xl bg-panel p-8 ring-1 ring-line">
          <p className="font-mono text-xs uppercase tracking-widest text-sig">Watchpost console</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Sign in to your cameras</h1>
          <div className="mt-8 space-y-4">
            <Field label="Email"><input type="email" autoComplete="username" className={inputCls(true)} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" /></Field>
            <Field label="Password"><input type="password" autoComplete="current-password" className={inputCls(true)} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" /></Field>
            {err && <p className="text-sm text-alert">{err}</p>}
            <Btn type="submit" loading={busy} className="w-full !py-3.5">{busy ? "Verifying…" : "Sign in securely"}</Btn>
            <button type="button" id="demo-fill" onClick={() => { setEmail(DEMO.email); setPw("demo-password"); }} className="w-full rounded-full py-3 text-sm font-semibold ring-1 ring-line hover:ring-sig">Use demo account</button>
          </div>
          <p className="mt-6 text-center text-xs text-paper/40">🔒 End-to-end encrypted · SOC 2 Type II</p>
        </form>
      </div>
    </section>
  );
}

function Console({ s, out }: { s: Session; out: () => void }) {
  const toast = useToast();
  const [mode, setMode] = useState<Mode>("away");
  const [modeBusy, setModeBusy] = useState<Mode | null>(null);
  const [focus, setFocus] = useState(CAMS[0]);
  const [events, setEvents] = useState<Ev[]>([]);
  const [filter, setFilter] = useState<"all" | Ev["kind"]>("all");
  const [incident, setIncident] = useState<"open" | "handled" | null>(null);
  const [act, setAct] = useState<string | null>(null);
  const [guard, setGuard] = useState(false);
  const seq = useRef(0);

  useEffect(() => {
    setMode(store.get<Mode>("mode", "away"));
    const seed: Ev[] = POOL.slice(0, 4).map((e, i) => ({ ...e, id: seq.current++, t: new Date(Date.now() - (i + 1) * 420000).toLocaleTimeString("en-GB") }));
    setEvents(seed);
    const id = setInterval(() => {
      const e = POOL[Math.floor(Math.random() * POOL.length)];
      setEvents((l) => [{ ...e, id: seq.current++, t: now() }, ...l].slice(0, 30));
    }, 6000);
    const inc = setTimeout(() => {
      setEvents((l) => [{ id: seq.current++, t: now(), cam: "BACK GATE", text: "Unknown person · escalated to agent", kind: "alert" }, ...l]);
      setIncident("open");
    }, store.get("incidentSeen", false) ? 60000 : 7000);
    return () => { clearInterval(id); clearTimeout(inc); };
  }, []);

  async function switchMode(m: Mode) {
    if (m === mode) return;
    setModeBusy(m); await wait(1100); setModeBusy(null);
    setMode(m); store.set("mode", m);
    toast({ type: m === "disarmed" ? "info" : "ok", title: m === "disarmed" ? "System disarmed" : `Armed · ${m === "home" ? "Home (perimeter only)" : "Away (all zones)"}`, sub: `Changed by ${s.name.split(" ")[0]} · ${now()}` });
  }
  async function action(key: string, title: string, sub: string, ms = 1300) {
    setAct(key); await wait(ms); setAct(null);
    toast({ type: "ok", title, sub });
  }
  async function resolve(kind: "talk" | "guard" | "familiar") {
    setAct(kind); await wait(kind === "guard" ? 1800 : 1300); setAct(null);
    store.set("incidentSeen", true);
    if (kind === "talk") { toast({ type: "ok", title: "Talk-down played at Back Gate", sub: "“You are being recorded. Leave the property now.”" }); setIncident("handled"); }
    if (kind === "guard") { setGuard(true); toast({ type: "ok", title: "Guard dispatched", sub: "Unit 14 · ETA 6 minutes · live tracking in the app" }); setIncident("handled"); }
    if (kind === "familiar") { toast({ type: "info", title: "Marked as familiar", sub: "This person won't trigger alerts again" }); setIncident(null); }
    setEvents((l) => [{ id: seq.current++, t: now(), cam: "BACK GATE", text: kind === "familiar" ? "Alert dismissed · face added to familiar list" : kind === "talk" ? "Talk-down issued · subject leaving" : "Guard Unit 14 dispatched", kind: "info" }, ...l]);
  }

  const shown = events.filter((e) => filter === "all" || e.kind === filter);
  const dot = { person: "bg-sig", vehicle: "bg-info", alert: "bg-alert", info: "bg-mute" };

  return (
    <section className="min-h-screen pt-[72px]">
      <div className="mx-auto max-w-[1400px] px-4 py-6 lg:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/45">Rivera Home · 1200 Oak Ridge Dr</p>
            <h1 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">Security console</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div role="radiogroup" aria-label="System mode" className="flex rounded-full bg-panel p-1 ring-1 ring-line">
              {(["disarmed", "home", "away"] as Mode[]).map((m) => (
                <button key={m} role="radio" aria-checked={mode === m} disabled={!!modeBusy} onClick={() => switchMode(m)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${mode === m ? (m === "disarmed" ? "bg-paper text-ink" : "bg-sig text-ink") : "text-paper/60 hover:text-paper"}`}>
                  {modeBusy === m && <span className="spinner !size-3" />}{m === "disarmed" ? "Disarmed" : `Armed · ${m}`}
                </button>
              ))}
            </div>
            <button onClick={out} className="rounded-full px-4 py-2 text-xs font-semibold ring-1 ring-line hover:ring-alert">Sign out</button>
          </div>
        </div>

        {incident === "open" && (
          <div className="anim-toast mt-5 flex flex-wrap items-center gap-4 rounded-2xl bg-alert/10 p-4 ring-1 ring-alert/60">
            <span className="relative grid size-3 place-items-center"><i className="anim-ring absolute size-3 rounded-full bg-alert" /><i className="size-2.5 rounded-full bg-alert" /></span>
            <div className="flex-1"><p className="font-semibold">Unknown person at Back Gate</p><p className="text-sm text-paper/60">Agent Maya R. is watching live · not on your familiar list · {mode === "disarmed" ? "system disarmed" : "system armed"}</p></div>
            <div className="flex flex-wrap gap-2">
              <Btn variant="ghost" className="!px-4 !py-2" loading={act === "familiar"} disabled={!!act} onClick={() => resolve("familiar")}>Mark familiar</Btn>
              <Btn variant="ghost" className="!px-4 !py-2" loading={act === "talk"} disabled={!!act} onClick={() => resolve("talk")}>🔊 Talk-down</Btn>
              <Btn className="!bg-alert !px-4 !py-2 !text-white" loading={act === "guard"} disabled={!!act} onClick={() => resolve("guard")}>Dispatch guard</Btn>
            </div>
          </div>
        )}
        {guard && <p className="mt-3 rounded-xl bg-info/10 px-4 py-2.5 text-sm text-info ring-1 ring-info/40">🚓 Guard Unit 14 en route · ETA 6 min · incident #A-20931 logged with verified video</p>}

        <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_340px]">
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
              <Feed scene={focus.scene} name={`${focus.name} · LIVE`} alert={incident === "open" && focus.id === "c2"} className="aspect-[16/8]" />
              <div className="flex flex-wrap items-center gap-2 border-t border-line p-3">
                <Btn variant="ghost" className="!px-4 !py-2" loading={act === "snap"} disabled={!!act} onClick={() => action("snap", "Snapshot saved", `${focus.name} · ${now()}`, 700)}>📷 Snapshot</Btn>
                <Btn variant="ghost" className="!px-4 !py-2" loading={act === "clip"} disabled={!!act} onClick={() => action("clip", "Clip exported", `${focus.name.toLowerCase().replace(/\W+/g, "-")}-last-60s.mp4 · 18.4 MB`, 1800)}>⤓ Export 60s clip</Btn>
                <Btn variant="ghost" className="!px-4 !py-2" loading={act === "siren"} disabled={!!act} onClick={() => action("siren", "Siren test played", "10-second test at 70 dB", 1000)}>🚨 Siren</Btn>
                <span className="ml-auto font-mono text-xs text-paper/45">4K · 30fps · AI on</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {CAMS.map((c) => (
                <button key={c.id} onClick={() => setFocus(c)} aria-pressed={focus.id === c.id} className={`overflow-hidden rounded-xl text-left ring-2 transition ${focus.id === c.id ? "ring-sig" : "ring-transparent hover:ring-line"}`}>
                  <Feed scene={c.scene} name={c.name} compact alert={incident === "open" && c.id === "c2"} className="aspect-[16/10]" />
                </button>
              ))}
            </div>
            <div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
              <p className="border-b border-line px-5 py-3 font-display font-semibold">Device health</p>
              <div className="divide-y divide-line text-sm">
                {CAMS.map((c) => (
                  <div key={c.id} className="flex items-center gap-4 px-5 py-3">
                    <i className="size-2 rounded-full bg-sig" /><span className="flex-1 font-mono text-xs">{c.name}</span>
                    <span className="w-28 text-xs text-paper/55">{c.battery === null ? "⚡ Wired power" : `🔋 ${c.battery}%`}</span>
                    <span className="hidden w-24 sm:block"><span className="block h-1.5 rounded-full bg-panel-2"><span className={`block h-full rounded-full ${c.signal > 80 ? "bg-sig" : "bg-info"}`} style={{ width: `${c.signal}%` }} /></span></span>
                    <span className="w-14 text-right font-mono text-xs text-paper/55">{c.signal}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex max-h-[860px] flex-col overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
            <div className="border-b border-line p-4">
              <div className="flex items-center justify-between"><p className="font-display font-semibold">Live events</p><span className="flex items-center gap-1.5 font-mono text-[11px] text-sig"><i className="anim-blink size-1.5 rounded-full bg-sig" />STREAMING</span></div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(["all", "person", "vehicle", "alert", "info"] as const).map((k) => (
                  <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k} className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${filter === k ? "bg-sig text-ink" : "bg-panel-2 text-paper/60"}`}>{k === "info" ? "system" : k}</button>
                ))}
              </div>
            </div>
            <ol className="flex-1 space-y-1 overflow-y-auto p-3" aria-live="polite">
              {shown.map((e) => (
                <li key={e.id} className={`anim-toast flex gap-3 rounded-xl p-3 ${e.kind === "alert" ? "bg-alert/10" : "hover:bg-panel-2"}`}>
                  <i className={`mt-1.5 size-2 shrink-0 rounded-full ${dot[e.kind]}`} />
                  <div className="min-w-0"><p className="text-sm">{e.text}</p><p className="mt-0.5 font-mono text-[11px] text-paper/40">{e.t} · {e.cam}</p></div>
                </li>
              ))}
              {shown.length === 0 && <li className="p-6 text-center text-sm text-paper/40">No {filter} events yet</li>}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
