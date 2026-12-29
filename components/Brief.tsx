"use client";

import { Briefcase, Code2, Download, GraduationCap, History, MessageCircle, Shield, UserRound, Wrench } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { person } from "../lib/content";
import CopyButton from "./CopyButton";
import Sheet from "./Sheet";

const icons = { role: UserRound, now: Briefcase, before: History, study: GraduationCap, tools: Wrench, army: Shield } as Record<string, typeof Code2>;

export default function Brief({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language, t } = useLanguage();
  const summary = [
    person.name[language].join(" "),
    ...t.brief.rows.map(([, label, value]) => `${label}: ${value}`),
    `${person.phone}, ${person.email}`,
    person.linkedin,
  ].join("\n");

  return (
    <Sheet open={open} onClose={onClose} title={t.brief.title} closeLabel={t.brief.close}>
      <dl className="brief">
        {t.brief.rows.map(([id, label, value]) => {
          const Icon = icons[id] ?? Code2;
          return (
            <div key={id}>
              <dt>
                <Icon size={18} aria-hidden="true" />
                {label}
              </dt>
              <dd>{value}</dd>
            </div>
          );
        })}
      </dl>
      <div className="actions">
        <a className="button primary" href={person.whatsapp} target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" />
          {t.contact.whatsapp}
        </a>
        <a className="button quiet" href={person.cv} download>
          <Download size={18} aria-hidden="true" />
          {t.contact.cv}
        </a>
        <CopyButton className="button quiet" text={summary} label={t.brief.copy} done={t.brief.copied} />
      </div>
    </Sheet>
  );
}
