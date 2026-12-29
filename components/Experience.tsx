"use client";

import { GraduationCap, Presentation, Shield, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { education, experience, Milestone } from "../lib/content";
import Emphasis from "./Emphasis";

const icons: Record<string, typeof Shield> = {
  magshimim: ShieldCheck,
  tapuach: Presentation,
  hms: Workflow,
  army: Shield,
  google: Sparkles,
  sce: GraduationCap,
};

function Timeline({ items }: { items: Milestone[] }) {
  const { language } = useLanguage();
  return (
    <ol className="timeline">
      {items.map((item) => {
        const Icon = icons[item.id];
        return (
          <li key={item.id}>
            <span className="milestone-icon">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div>
              <h3>{item.title[language]}</h3>
              <p className="place">{item.place[language]}</p>
            </div>
            {item.detail && <p className="detail">{item.detail[language]}</p>}
            <span className="years">
              <bdi>{item.years[language]}</bdi>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="experience">
      <div className="wrap">
        <p className="statement">
          <Emphasis text={t.experience.statement} />
        </p>

        <h2>{t.experience.title}</h2>
        <Timeline items={experience} />
        <h2 className="second">{t.experience.education}</h2>
        <Timeline items={education} />
      </div>
    </section>
  );
}
