"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { person } from "../lib/content";
import { useLiquid } from "../lib/useLiquid";

const sections = ["experience", "work", "skills", "contact"] as const;

export default function Nav() {
  const { language, toggleLanguage, t } = useLanguage();
  const bar = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  useLiquid(bar);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={bar} className="glass nav">
      <a className="brand" href="#top" aria-label={t.nav.top}>
        {person.name[language].join(" ")}
      </a>
      <nav aria-label={t.nav.label}>
        {sections.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            {active === id && (
              <motion.span
                layoutId="nav-marker"
                className="marker"
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              />
            )}
            <span>{t.nav[id]}</span>
          </a>
        ))}
      </nav>
      <button type="button" className="language" lang={language === "he" ? "en" : "he"} onClick={toggleLanguage}>
        <Languages size={18} aria-hidden="true" />
        {t.nav.switch}
      </button>
    </header>
  );
}
