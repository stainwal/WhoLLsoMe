"use client";

// One passage: plain version first ("In plain words", stored, AI-written offline), then the verbatim
// original with its location, credited to work and translator. Below it, Save and (when there is a
// statement to explain against) the Explain button.

import { useEffect, useState } from "react";
import { REPORT_REASONS } from "@/lib/report-reasons";
import { getTurnstileToken } from "@/lib/turnstile-client";
import { isSaved, remove, save, type ShownPassage } from "@/lib/saved";

export type ExplainState =
  | { kind: "idle" }
  | { kind: "loading"; slow: boolean }
  | { kind: "done"; text: string; label: string }
  | { kind: "error"; message: string };

export function PassageBody({ p, headingId }: { p: ShownPassage; headingId?: string }) {
  return (
    <div className="passage-grid">
      <section className="card" aria-labelledby={headingId ? `${headingId}-plain` : undefined}>
        <p className="label" id={headingId ? `${headingId}-plain` : undefined}>In plain words</p>
        <p className="plain">{p.plain}</p>
        <p className="hint">Written with AI and checked; the original is the source.</p>
      </section>
      <section className="card" aria-labelledby={headingId ? `${headingId}-orig` : undefined}>
        <p className="label" id={headingId ? `${headingId}-orig` : undefined}>The original</p>
        <p className="location">{p.location}</p>
        <blockquote className="original" style={{ margin: 0 }}>{p.text}</blockquote>
        <p className="credit">
          <cite>{p.work}</cite> · {p.translator}
        </p>
      </section>
    </div>
  );
}

export function SaveButton({ p }: { p: ShownPassage }) {
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => setSaved(isSaved(p.pid)), [p.pid]);

  function toggle() {
    const ok = saved ? remove(p.pid) : save(p);
    if (!ok) {
      setMsg("This browser won't let the site save. Saving needs site storage turned on.");
      return;
    }
    setSaved(!saved);
    setMsg(saved ? "Removed from Saved." : "Saved on this device.");
  }

  return (
    <>
      <button type="button" onClick={toggle} aria-pressed={saved}>
        {saved ? "Saved ✓" : "Save"}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">{msg}</span>
      {msg.startsWith("This browser") && <p className="error">{msg}</p>}
    </>
  );
}

export function ExplainBlock({ state, onExplain }: { state: ExplainState; onExplain: () => void }) {
  return (
    <div>
      {state.kind !== "done" && (
        <button type="button" onClick={onExplain} disabled={state.kind === "loading"}>
          {state.kind === "loading" ? "Explaining…" : "Explain how this applies to me"}
        </button>
      )}
      <div className="status" role="status" aria-live="polite">
        {state.kind === "loading" && (
          <p>
            <span className="spinner" aria-hidden="true" />
            {state.slow ? "Still writing — this can take up to half a minute." : "Writing an explanation…"}
          </p>
        )}
        {state.kind === "error" && <p className="error">{state.message}</p>}
      </div>
      {state.kind === "done" && (
        <section className="explain" aria-label="AI-generated explanation">
          <p className="label">{state.label}</p>
          <p style={{ margin: 0 }}>{state.text}</p>
        </section>
      )}
    </div>
  );
}

/** "Report this response": pick a reason, send. Only the passage id and the reason go to the server. */
export function ReportBlock({ pid, explained, searched = true }: { pid: string; explained: boolean; searched?: boolean }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    setOpen(false);
    setReason("");
    setState("idle");
    setMsg("");
  }, [pid]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!reason) return setMsg("Please choose a reason.");
    setState("sending");
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pid, reason, turnstileToken: await getTurnstileToken() }),
      });
      if (res.ok) {
        setState("sent");
        setMsg("Thanks. This passage has been reported.");
        return;
      }
      setState("error");
      setMsg(res.status === 429 ? "Too many reports from you in the last hour. Please try later." : "Couldn't send the report. Please try again.");
    } catch {
      setState("error");
      setMsg("Couldn't reach the site. Check your connection and try again.");
    }
  }

  const reasons = REPORT_REASONS.filter(
    (r) => (explained || r.id !== "explain_wrong") && (searched || r.id !== "doesnt_fit"),
  );
  return (
    <div className="report">
      {state === "sent" ? (
        <p role="status">{msg}</p>
      ) : !open ? (
        <button type="button" className="link" onClick={() => setOpen(true)} aria-expanded={false}>
          Report this response
        </button>
      ) : (
        <form onSubmit={send}>
          <fieldset>
            <legend>What&apos;s wrong with it?</legend>
            {reasons.map((r) => (
              <label key={r.id} className="radio">
                <input type="radio" name={`reason-${pid}`} value={r.id} checked={reason === r.id} onChange={() => setReason(r.id)} />
                {r.label}
              </label>
            ))}
          </fieldset>
          <p className="hint">Only the passage and the reason are sent, not what you wrote.</p>
          <div className="actions">
            <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send report"}</button>
            <button type="button" className="link" onClick={() => setOpen(false)}>Cancel</button>
          </div>
          <p className="status" role="status" aria-live="polite">{msg && <span className="error">{msg}</span>}</p>
        </form>
      )}
    </div>
  );
}
