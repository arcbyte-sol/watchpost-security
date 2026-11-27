"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Toasts ---------- */
type Toast = { id: number; title: string; sub?: string; type: "ok" | "err" | "info" };
const ToastCtx = createContext<(t: Omit<Toast, "id">) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setList((l) => [...l, { ...t, id }]);
    setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 4600);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts fixed bottom-5 right-5 z-[100] flex flex-col gap-3 max-sm:left-4 max-sm:right-4" aria-live="polite">
        {list.map((t) => (
          <div key={t.id} className="anim-toast flex items-start gap-3 rounded-xl bg-panel-2 text-paper px-4 py-3.5 shadow-2xl ring-1 ring-sig/20 sm:w-[360px]">
            <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold ${t.type === "ok" ? "bg-sig text-ink" : t.type === "err" ? "bg-alert text-white" : "bg-panel-2 text-sig"}`}>
              {t.type === "ok" ? "✓" : t.type === "err" ? "!" : "i"}
            </span>
            <div className="min-w-0">
              <p className="font-semibold leading-snug">{t.title}</p>
              {t.sub && <p className="mt-0.5 text-sm text-paper/65">{t.sub}</p>}
            </div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Buttons ---------- */
export function Btn({ loading, children, variant = "sig", className = "", ...p }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; variant?: "sig" | "dark" | "ghost" | "light" }) {
  const v = {
    sig: "bg-sig text-ink hover:bg-sig-d",
    dark: "bg-ink text-paper hover:bg-panel-2",
    ghost: "ring-1 ring-current/25 hover:ring-current/60",
    light: "bg-paper text-ink hover:bg-white",
  }[variant];
  return (
    <button {...p} disabled={loading || p.disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${v} ${className}`}>
      {loading && <span className="spinner" aria-hidden />}
      {children}
    </button>
  );
}

/* ---------- Form field ---------- */
export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-alert">{error}</span>}
    </label>
  );
}
export const inputCls = (dark = false, bad = false) =>
  `w-full rounded-lg px-3.5 py-3 text-[15px] outline-none transition ring-1 focus:ring-2 focus:ring-sig ${
    dark ? "bg-panel text-paper placeholder:text-paper/35 ring-line" : "bg-white text-ink placeholder:text-ink/35 ring-ink/12"
  } ${bad ? "!ring-alert" : ""}`;

/* ---------- Scroll reveal + count-up ---------- */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>;
}

export function CountUp({ to, prefix = "", suffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1600); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref} data-count={to}>{prefix}{v.toFixed(decimals)}{suffix}</span>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.2em] ${dark ? "text-sig" : "text-info"}`}>
      <span className="h-px w-6 bg-current" />{children}
    </p>
  );
}

export function Modal({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ReactNode; label: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal aria-label={label}>
      <div className="anim-toast relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-panel text-paper ring-1 ring-line shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-panel-2 text-paper hover:bg-alert">✕</button>
        {children}
      </div>
    </div>
  );
}
