"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2600);
    return () => window.clearTimeout(timer);
  }, [state]);
  async function copy() {
    try { await navigator.clipboard.writeText(email); setState("copied"); } catch { setState("failed"); }
  }
  return (
    <button type="button" className="copy-email" onClick={copy}>
      {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{state === "copied" ? "Email copied" : state === "failed" ? `Copy blocked. Write to ${email}` : "Copy email"}</span>
    </button>
  );
}
