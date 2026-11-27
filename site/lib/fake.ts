// Simulated backend: every request is a timed promise + localStorage. Nothing leaves the browser.
export const wait = (ms = 1400) => new Promise<void>((r) => setTimeout(r, ms + Math.random() * 500));

export const store = {
  get<T>(k: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;
    try { const v = localStorage.getItem("watchpost:" + k); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
  },
  set(k: string, v: unknown) { localStorage.setItem("watchpost:" + k, JSON.stringify(v)); },
  del(k: string) { localStorage.removeItem("watchpost:" + k); },
};

export const ref = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/* System builder pricing (fictional). */
export const DEVICES = [
  { id: "turret", name: "4K AI Turret", spec: "8MP · 30m night vision · person/vehicle AI", price: 189, cover: 3 },
  { id: "ptz", name: "PTZ Tracker", spec: "25× zoom · auto-tracking · 150m IR", price: 649, cover: 8 },
  { id: "doorbell", name: "Video Doorbell", spec: "2K HDR · package detection · 2-way talk", price: 159, cover: 1 },
  { id: "thermal", name: "Thermal Perimeter", spec: "Heat signature · fence-line intrusion", price: 1290, cover: 10 },
  { id: "lpr", name: "Plate Reader (LPR)", spec: "Reads plates up to 60 km/h", price: 890, cover: 2 },
  { id: "sensor", name: "Door/Window Sensor", spec: "Tamper-proof · 5-yr battery", price: 39, cover: 0.5 },
] as const;
export type DeviceId = (typeof DEVICES)[number]["id"];

export const PLANS = [
  { id: "self", name: "Self-monitored", monthly: 0, desc: "App alerts, 7-day cloud clips" },
  { id: "smart", name: "Smart Monitoring", monthly: 39, desc: "AI verification, 30-day 24/7 recording" },
  { id: "guarded", name: "Guarded 24/7", monthly: 89, desc: "Live agents, talk-down & police dispatch" },
] as const;
export type PlanId = (typeof PLANS)[number]["id"];

export const PROPERTY = { home: { label: "Home", entries: 4, need: 8 }, business: { label: "Business", entries: 6, need: 16 }, retail: { label: "Retail", entries: 5, need: 14 }, industrial: { label: "Industrial site", entries: 8, need: 30 } } as const;
export type Property = keyof typeof PROPERTY;

export function quote(qty: Record<string, number>, plan: PlanId, property: Property) {
  const hardware = DEVICES.reduce((a, d) => a + d.price * (qty[d.id] ?? 0), 0);
  const units = DEVICES.reduce((a, d) => a + (qty[d.id] ?? 0), 0);
  const install = units === 0 ? 0 : 149 + units * 45;
  const coverage = Math.min(100, Math.round((DEVICES.reduce((a, d) => a + d.cover * (qty[d.id] ?? 0), 0) / PROPERTY[property].need) * 100));
  const monthly = PLANS.find((p) => p.id === plan)!.monthly;
  return { hardware, install, units, coverage, monthly, today: hardware + install };
}

// tiny dev-only self-check of the pricing math
if (process.env.NODE_ENV !== "production") {
  const q = quote({ turret: 4, doorbell: 1 }, "smart", "home");
  console.assert(q.hardware === 4 * 189 + 159 && q.install === 149 + 5 * 45 && q.coverage === 100, "quote math");
}
