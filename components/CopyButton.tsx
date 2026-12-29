"use client";

import { useEffect, useState } from "react";

export default function CopyButton({ text, label, done, className }: { text: string; label: string; done: string; className: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      navigator.vibrate?.(10);
    } catch {
      // Clipboard access was denied. The text is on screen to select by hand.
    }
  };

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
