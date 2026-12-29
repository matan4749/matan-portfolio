"use client";

import { useRef, useState } from "react";
import {
  Bot,
  Brain,
  ExternalLink,
  Github,
  GraduationCap,
  Hammer,
  LayoutTemplate,
  MessagesSquare,
  ShoppingCart,
  Smartphone,
  Users,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { person, Project, projects, repositories } from "../lib/content";
import { useCalm } from "../lib/preferences";
import Emphasis from "./Emphasis";
import Phone from "./Phone";

const glyphs: Record<string, typeof Bot> = {
  signifik: LayoutTemplate,
  shopping: ShoppingCart,
  bein: MessagesSquare,
  renovations: Hammer,
  devduel: Bot,
  room8: Users,
  schovid: GraduationCap,
  thinkwell: Brain,
};

export function AppIcon({ project }: { project: Project }) {
  const Glyph = glyphs[project.id];
  return (
    <span className="app-icon" data-app={project.id} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- a 5 KB icon gains nothing from the optimizer */}
      {Glyph ? <Glyph strokeWidth={1.7} /> : <img src={`/apps/${project.id}.webp`} alt="" width={180} height={180} />}
    </span>
  );
}

export default function Projects() {
  const { language, t } = useLanguage();
  const calm = useCalm();
  const phone = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const show = (id: string) => {
    setOpenId(id);
    // On narrow screens the phone is above the list, so bring it back into view.
    if (window.matchMedia("(max-width: 899px)").matches) {
      phone.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <section id="work" className="work" tabIndex={-1}>
      <div className="wrap">
        <h2>{t.work.title}</h2>
        <p className="lead">{t.work.lead}</p>
        <div className="work-layout">
          <div ref={phone} className="phone-column">
            <Phone project={projects.find((item) => item.id === openId) ?? null} onOpen={setOpenId} onHome={() => setOpenId(null)} />
          </div>
          <div>
          {(["client", "product"] as const).map((kind) => (
          <div key={kind} className="project-group">
          <h3>{t.work[kind]}</h3>
          {kind === "client" && <p><Emphasis text={t.work.clientText} /></p>}
          <ul className="project-list">
            {projects.filter((item) => item.kind === kind).map((project) => {
              const open = project.id === openId;
              return (
                <li key={project.id} data-open={open}>
                  <button type="button" aria-pressed={open} onClick={() => show(project.id)}>
                    <AppIcon project={project} />
                    <span>
                      <strong>{project.title[language]}</strong>
                      <span className="summary">{project.summary[language]}</span>
                    </span>
                    <Smartphone className="show-icon" size={20} aria-hidden="true" />
                    <span className="sr-only">{t.work.open}</span>
                  </button>
                  {open && (
                    <div className="project-links">
                      <span className="tech" dir="ltr">
                        {project.tech.join(", ")}
                      </span>
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer">
                          <ExternalLink size={16} aria-hidden="true" />
                          {t.work.live}
                        </a>
                      )}
                      <a href={project.source} target="_blank" rel="noreferrer">
                        <Github size={16} aria-hidden="true" />
                        {t.work.source}
                        <span className="sr-only">, {t.work.newTab}</span>
                      </a>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          </div>
          ))}
          </div>
        </div>

        <div className="more-head">
          <h3>{t.work.more}</h3>
          <a href={person.github} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" />
            {t.work.all}
            <span className="sr-only">, {t.work.newTab}</span>
          </a>
        </div>
        <ul className="more">
          {repositories.map((item) => (
            <li key={item.name}>
              <a href={`${person.github}/${item.name}`} target="_blank" rel="noreferrer">
                <strong>{item.title[language]}</strong>
                <span>{item.summary[language]}</span>
                <span className="sr-only">{t.work.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
