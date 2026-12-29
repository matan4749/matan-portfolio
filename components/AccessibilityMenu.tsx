"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Accessibility, ALargeSmall, Blend, Contrast, Link, Minus, Plus, StretchHorizontal, Wind } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { person } from "../lib/content";
import { defaults, Preferences, setPreferences, usePreferences } from "../lib/preferences";

const switches = ["contrast", "calm", "solid", "links", "spacing"] as const;

const icons = { contrast: Contrast, calm: Wind, solid: Blend, links: Link, spacing: StretchHorizontal };

export default function AccessibilityMenu() {
  const { t } = useLanguage();
  const preferences = usePreferences();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const key = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const outside = (event: globalThis.PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  const change = (next: Partial<Preferences>) => setPreferences({ ...preferences, ...next });
  const resize = (step: number) =>
    change({ text: Math.min(3, Math.max(0, preferences.text + step)) as Preferences["text"] });

  return (
    <div ref={root}>
      <button
        ref={trigger}
        type="button"
        className="glass float float-start"
        aria-label={t.a11y.open}
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen(!open)}
      >
        <Accessibility size={24} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="a11y-panel"
            role="dialog"
            aria-label={t.a11y.title}
            tabIndex={-1}
            className="a11y-panel"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ type: "spring", bounce: 0, duration: 0.35 }}
          >
            <h2>{t.a11y.title}</h2>
            <div className="a11y-row">
              <span className="with-icon">
                <ALargeSmall size={20} aria-hidden="true" />
                {t.a11y.text}
              </span>
              <span className="stepper">
                <button type="button" className="round" aria-label={t.a11y.smaller} disabled={preferences.text === 0} onClick={() => resize(-1)}>
                  <Minus size={18} aria-hidden="true" />
                </button>
                <output dir="ltr">{100 + preferences.text * 15}%</output>
                <button type="button" className="round" aria-label={t.a11y.larger} disabled={preferences.text === 3} onClick={() => resize(1)}>
                  <Plus size={18} aria-hidden="true" />
                </button>
              </span>
            </div>
            {switches.map((name) => {
              const Icon = icons[name];
              return (
              <button
                key={name}
                type="button"
                role="switch"
                aria-checked={preferences[name]}
                className="a11y-row"
                onClick={() => change({ [name]: !preferences[name] })}
              >
                <span className="with-icon">
                  <Icon size={20} aria-hidden="true" />
                  {t.a11y[name]}
                </span>
                <span className="switch" aria-hidden="true" />
              </button>
              );
            })}
            <div className="a11y-foot">
              <a href={`mailto:${person.email}`}>{t.a11y.help}</a>
              <button type="button" onClick={() => setPreferences(defaults)}>
                {t.a11y.reset}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
