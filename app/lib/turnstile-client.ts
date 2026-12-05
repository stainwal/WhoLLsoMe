// Cloudflare Turnstile in the browser (Plan Day 26): one fresh token per paid request (search, Explain,
// report). Off until NEXT_PUBLIC_TURNSTILE_SITE_KEY is set at build time; the server checks tokens only when
// TURNSTILE_SECRET_KEY is set (lib/guards.ts), so both keys go into Vercel together, then a redeploy.
// The widget is "interaction-only": most visitors never see it; a suspicious browser gets a checkbox.

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TIMEOUT_MS = 20_000;

let loading: Promise<Turnstile> | null = null;
let widgetId: string | null = null;
let used = false;
let pending: { resolve: (t: string) => void; reject: (e: Error) => void } | null = null;
let queue: Promise<unknown> = Promise.resolve();

export const turnstileOn = Boolean(SITE_KEY);

function load(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile missing")));
    s.onerror = () => {
      loading = null; // allow a retry on the next request
      reject(new Error("turnstile script failed to load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

function fresh(ts: Turnstile): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => {
      pending = null;
      reject(new Error("turnstile timeout"));
    }, TIMEOUT_MS);
    pending = {
      resolve: (t) => { clearTimeout(timer); pending = null; resolve(t); },
      reject: (e) => { clearTimeout(timer); pending = null; reject(e); },
    };
    if (widgetId === null) {
      const el = document.createElement("div");
      el.className = "turnstile-box";
      document.body.appendChild(el);
      widgetId = ts.render(el, {
        sitekey: SITE_KEY,
        execution: "execute",
        appearance: "interaction-only",
        callback: (t: string) => pending?.resolve(t),
        "error-callback": () => pending?.reject(new Error("turnstile error")),
        "expired-callback": () => (used = true),
      });
    } else if (used) {
      ts.reset(widgetId); // a token works once; start a new challenge
    }
    used = true;
    ts.execute(widgetId);
  });
}

/** A one-time token for the next request, or undefined when Turnstile is off or failed (the server decides). */
export function getTurnstileToken(): Promise<string | undefined> {
  if (!SITE_KEY) return Promise.resolve(undefined);
  const next = queue.then(async () => fresh(await load())).catch(() => undefined);
  queue = next;
  return next;
}
