"use client";

import { animate, AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { BatteryFull, Github, Signal, Wifi } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Project, projects } from "../lib/content";
import { useCalm } from "../lib/preferences";
import { AppIcon } from "./Projects";

/** Sites render at a real iPhone width and are then scaled to fit the frame. */
const SITE_WIDTH = 390;

/** Slices stacked behind the front give the body a real, visible edge. */
const SLICES = Array.from({ length: 13 }, (_, index) => index * 2);

interface Props {
  project: Project | null;
  onOpen: (id: string) => void;
  onHome: () => void;
}

function App({ project, scale, onHome, origin }: { project: Project; scale: number; onHome: () => void; origin: string }) {
  const { language, t } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const lift = useMotionValue(0);
  const shrink = useTransform(lift, [0, 400], [1, 0.45]);
  const rise = useTransform(lift, (value) => value * -0.45);
  const drag = useRef<{ start: number; trail: { y: number; at: number }[]; moved: boolean } | null>(null);
  const skipClick = useRef(false);
  const [dragging, setDragging] = useState(false);

  const down = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    lift.stop();
    setDragging(true);
    drag.current = { start: event.clientY + lift.get(), trail: [{ y: event.clientY, at: event.timeStamp }], moved: false };
  };
  const move = (event: PointerEvent) => {
    const current = drag.current;
    if (!current) return;
    const distance = current.start - event.clientY;
    if (Math.abs(distance) > 8) current.moved = true;
    lift.set(Math.max(0, distance));
    current.trail.push({ y: event.clientY, at: event.timeStamp });
    while (current.trail.length > 2 && event.timeStamp - current.trail[0].at > 90) current.trail.shift();
  };
  const up = (event: PointerEvent) => {
    const current = drag.current;
    if (!current) return;
    drag.current = null;
    setDragging(false);
    skipClick.current = current.moved;
    if (!current.moved) return;
    const first = current.trail[0];
    const last = current.trail[current.trail.length - 1];
    const paused = event.timeStamp - last.at > 80;
    const velocity = paused ? 0 : ((first.y - last.y) / Math.max(last.at - first.at, 1)) * 1000;
    if (lift.get() + velocity * 0.2 > 110) onHome();
    else animate(lift, 0, { type: "spring", bounce: 0.15, duration: 0.4, velocity });
  };

  return (
    <motion.div
      className="app"
      style={{ transformOrigin: origin }}
      initial={{ scale: 0.16, opacity: 0, borderRadius: 160 }}
      animate={{ scale: 1, opacity: 1, borderRadius: 0 }}
      exit={{ scale: 0.16, opacity: 0, borderRadius: 160 }}
      transition={{ type: "spring", bounce: 0, duration: 0.45 }}
    >
      <motion.div className="app-body" style={{ scale: shrink, y: rise }}>
        {project.live ? (
          <>
            {!loaded && (
              <div className="app-loading" role="status">
                <AppIcon project={project} />
                {t.work.loading}…
              </div>
            )}
            <iframe
              src={project.live}
              title={project.title[language]}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setLoaded(true)}
              style={{ width: SITE_WIDTH, height: `calc(100% / ${scale})`, transform: `scale(${scale})`, pointerEvents: dragging ? "none" : "auto" }}
            />
          </>
        ) : (
          <div className="app-page">
            <AppIcon project={project} />
            <h3>{project.title[language]}</h3>
            <p>{project.summary[language]}</p>
            <p className="tech" dir="ltr">
              {project.tech.join(", ")}
            </p>
            <a className="button primary" href={project.source} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />
              {t.work.source}
            </a>
          </div>
        )}
      </motion.div>
      <button
        type="button"
        className="home-bar"
        aria-label={t.work.home}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={() => {
          if (!skipClick.current) onHome();
          skipClick.current = false;
        }}
      >
        <span />
      </button>
    </motion.div>
  );
}

export default function Phone({ project, onOpen, onHome }: Props) {
  const { language, t } = useLanguage();
  const calm = useCalm();
  const stand = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const element = screen.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setScale(element.clientWidth / SITE_WIDTH));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The phone turns toward the project list, which sits on the other side in English.
  const side = language === "he" ? -1 : 1;
  const spring = { stiffness: 120, damping: 22 };
  const pointerX = useSpring(0, spring);
  const pointerY = useSpring(0, spring);
  const facing = useSpring(1, spring);
  const { scrollYProgress } = useScroll({ target: stand, offset: ["start end", "start 0.25"] });

  useEffect(() => {
    // With a site open the phone turns a little closer to the visitor, so it is easier to use.
    facing.set(project ? 0.6 : 1);
  }, [facing, project]);

  useEffect(() => {
    if (calm) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }
    const follow = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, [calm, pointerX, pointerY]);

  const rotateY = useTransform(() => {
    const arrival = calm ? 0 : (1 - scrollYProgress.get()) * 24;
    return side * (25 * facing.get() + arrival) + pointerX.get() * 12;
  });
  const rotateX = useTransform(() => 9 * facing.get() - pointerY.get() * 8);
  const rotateZ = useTransform(() => side * 2.5 * facing.get());
  const sheen = useTransform(() => `${50 + rotateY.get() * 1.6}% 0`);

  // Apps grow out of their own icon and shrink back into it.
  const index = project ? projects.indexOf(project) : 0;
  const column = index % 4;
  const x = 14 + (language === "he" ? 3 - column : column) * 24;
  const origin = `${x}% ${17 + Math.floor(index / 4) * 13}%`;

  return (
    <div ref={stand} className="phone-stand" role="group" aria-label={t.work.phone}>
      <span className="phone-shadow" aria-hidden="true" />
      <motion.div className="phone" style={{ rotateX, rotateY, rotateZ }}>
        {SLICES.map((depth) => (
          <span key={depth} className="slice" aria-hidden="true" style={{ transform: `translateZ(${-depth}px)` }} />
        ))}
        <span className="keys" aria-hidden="true" />
        <div className="phone-face">
      <div ref={screen} className="screen">
        <div className="status" dir="ltr" aria-hidden="true">
          <span>9:41</span>
          <span>
            <Signal size={14} />
            <Wifi size={14} />
            <BatteryFull size={18} />
          </span>
        </div>
        <span className="island" aria-hidden="true" />
        <ul className="springboard" inert={project !== null}>
          {projects.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onOpen(item.id)}>
                <AppIcon project={item} />
                <span>{item.title[language]}</span>
              </button>
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {project && <App key={project.id} project={project} scale={scale} onHome={onHome} origin={origin} />}
        </AnimatePresence>
      </div>
          <motion.span className="sheen" aria-hidden="true" style={{ backgroundPosition: sheen }} />
        </div>
      </motion.div>
    </div>
  );
}
