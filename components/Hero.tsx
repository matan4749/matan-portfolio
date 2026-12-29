"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Smartphone, FileText } from "lucide-react";
import { KeyboardEvent, PointerEvent, useEffect, useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { person } from "../lib/content";
import { useCalm } from "../lib/preferences";
import { useLiquid } from "../lib/useLiquid";

/** Where a flick comes to rest, using the deceleration curve of a native scroll view. */
const project = (velocity: number, rate = 0.994) => ((velocity / 1000) * rate) / (1 - rate);

const rubberband = (over: number, size: number, constant = 0.55) =>
  (over * size * constant) / (size + constant * Math.abs(over));

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function soften(value: number, max: number) {
  if (value < 0) return rubberband(value, max);
  if (value > max) return max + rubberband(value - max, max);
  return value;
}

export default function Hero({ onBrief }: { onBrief: () => void }) {
  const { language, t } = useLanguage();
  const calm = useCalm();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  useLiquid(card);

  const [touched, setTouched] = useState(false);
  const [entered, setEntered] = useState(false);

  // The lens centre and resting radius, in stage pixels.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const base = useMotionValue(0);
  const size = useRef({ width: 0, height: 0 });
  const drag = useRef<{ dx: number; dy: number; trail: { x: number; y: number; at: number }[] } | null>(null);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Scrolling opens the lens until it covers the screen and the visitor is inside it.
  const radius = useTransform(() => {
    const { width, height } = size.current;
    const rest = base.get();
    const progress = calm ? 0 : clamp((scrollYProgress.get() - 0.04) / 0.72, 0, 1);
    const reach = Math.hypot(
      Math.max(x.get(), width - x.get()),
      Math.max(y.get(), height - y.get()),
    );
    return rest + (reach * 1.02 - rest) * progress ** 2.2;
  });
  const clip = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`;
  const origin = useMotionTemplate`${x}px ${y}px`;
  const zoom = useTransform(() => (calm ? 1.08 : 1.08 - 0.08 * clamp(scrollYProgress.get() / 0.6, 0, 1)));
  const lensX = useTransform(() => x.get() - radius.get());
  const lensY = useTransform(() => y.get() - radius.get());
  const diameter = useTransform(() => radius.get() * 2);
  // Invisible until the stage is measured, so a slow load never shows a stray lens.
  const rim = useTransform(() =>
    base.get() === 0 ? 0 : 1 - clamp((scrollYProgress.get() - 0.5) / 0.22, 0, 1),
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => setEntered(!calm && value > 0.45));

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      const before = size.current;
      size.current = { width, height };
      const narrow = width < 900;
      base.set(narrow ? clamp(width * 0.2, 64, 120) : clamp(width * 0.095, 100, 170));
      if (!before.width) {
        const home = narrow
          ? { x: width * 0.3, y: height * 0.235 }
          : { x: width * 0.605, y: height * 0.6 };
        y.set(home.y);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) x.set(home.x);
        else {
          x.set(width + 200);
          animate(x, home.x, { type: "spring", bounce: 0, duration: 1.4, delay: 0.25 });
        }
      } else {
        x.stop();
        y.stop();
        x.set((x.get() / before.width) * width);
        y.set((y.get() / before.height) * height);
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [base, x, y]);

  const point = (event: PointerEvent) => {
    const box = stage.current!.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    x.stop();
    y.stop();
    const at = point(event);
    drag.current = {
      dx: at.x - x.get(),
      dy: at.y - y.get(),
      trail: [{ ...at, at: event.timeStamp }],
    };
    setTouched(true);
  };

  const move = (event: PointerEvent) => {
    if (!drag.current) return;
    const at = point(event);
    const { dx, dy, trail } = drag.current;
    x.set(soften(at.x - dx, size.current.width));
    y.set(soften(at.y - dy, size.current.height));
    trail.push({ ...at, at: event.timeStamp });
    while (trail.length > 2 && event.timeStamp - trail[0].at > 90) trail.shift();
  };

  const release = (event: PointerEvent) => {
    if (!drag.current) return;
    const { trail } = drag.current;
    drag.current = null;
    const first = trail[0];
    const last = trail[trail.length - 1];
    const held = event.timeStamp - last.at > 80;
    const elapsed = Math.max(last.at - first.at, 1) / 1000;
    const vx = held ? 0 : (last.x - first.x) / elapsed;
    const vy = held ? 0 : (last.y - first.y) / elapsed;
    const spring = { type: "spring", bounce: calm ? 0 : 0.2, duration: 0.6 } as const;
    // Separate springs, so a diagonal flick keeps its own speed on each axis.
    animate(x, clamp(x.get() + project(vx), 0, size.current.width), { ...spring, velocity: vx });
    animate(y, clamp(y.get() + project(vy), 0, size.current.height), { ...spring, velocity: vy });
  };

  const nudge = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!step) return;
    event.preventDefault();
    setTouched(true);
    const spring = { type: "spring", bounce: 0, duration: 0.35 } as const;
    animate(x, clamp(x.get() + step[0] * 60, 0, size.current.width), spring);
    animate(y, clamp(y.get() + step[1] * 60, 0, size.current.height), spring);
  };

  const [first, last] = person.name[language];

  return (
    <section ref={section} className="hero" data-calm={calm}>
      <div ref={stage} className="stage">
        <div className="studio" inert={entered}>
          <h1 className="name">
            <span>{first} </span>
            <span>{last}</span>
          </h1>
          <Image className="portrait" src="/portrait.webp" alt={t.hero.portrait} width={792} height={951} priority unoptimized />
          <div ref={card} className="intro">
            <div>
              <p className="role">{t.hero.role}</p>
              <p className="line">{t.hero.line}</p>
            </div>
            <div className="actions">
              <a className="button primary" href="#work">
                <Smartphone size={18} aria-hidden="true" />
                {t.hero.work}
              </a>
              <button type="button" className="button glass" onClick={onBrief}>
                <FileText size={18} aria-hidden="true" />
                {t.hero.brief}
              </button>
            </div>
          </div>
        </div>

        <motion.div className="under" style={{ clipPath: clip }} aria-hidden="true">
          <motion.div className="under-inner" style={{ scale: zoom, transformOrigin: origin }}>
            <div className="name wire">
              <span>{first}</span>
              <span>{last}</span>
            </div>
            <Image className="portrait" src="/portrait-code.webp" alt="" width={792} height={951} priority unoptimized />
            <pre className="spec" dir="ltr">{`const matan = {
  role: "software engineer",
  teaches: ["Python", "OOP"],
};`}</pre>
          </motion.div>
        </motion.div>

        <motion.button
          type="button"
          className="lens"
          aria-label={t.hero.lens}
          style={{ x: lensX, y: lensY, width: diameter, height: diameter, opacity: rim, pointerEvents: entered ? "none" : "auto" }}
          onPointerDown={grab}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={nudge}
        >
          <span className="lens-hint" data-hidden={touched || entered}>
            {t.hero.hint}
          </span>
        </motion.button>
      </div>
    </section>
  );
}
