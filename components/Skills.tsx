"use client";

import { Code2, Workflow, Wrench } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { skills } from "../lib/content";

const icons: Record<string, typeof Code2> = { development: Code2, automation: Workflow, tools: Wrench };

export default function Skills() {
  const { language, t } = useLanguage();

  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <h2>{t.skills.title}</h2>
        <div className="skill-columns">
          {skills.map(({ id, group, items }) => {
            const Icon = icons[id];
            return (
              <div key={id}>
                <h3 className="with-icon">
                  <Icon size={22} aria-hidden="true" />
                  {group[language]}
                </h3>
                <ul>
                  {items.map((skill) => (
                    <li key={skill}>
                      <bdi>{skill}</bdi>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
