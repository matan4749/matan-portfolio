"use client";

import { useRef } from "react";
import { Download, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { person } from "../lib/content";
import { useLiquid } from "../lib/useLiquid";
import CopyButton from "./CopyButton";

export default function Contact() {
  const { language, t } = useLanguage();
  const panel = useRef<HTMLDivElement>(null);
  useLiquid(panel, 80);

  return (
    <section id="contact" className="contact">
      <div className="contact-stage">
        <h2 className="contact-title">{t.contact.title}</h2>
        <div ref={panel} className="glass contact-panel">
          <p className="lead">{t.contact.line}</p>
          <div className="actions">
            <a className="button primary" href={person.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              {t.contact.whatsapp}
            </a>
            <a className="button quiet" href={person.cv} download>
              <Download size={18} aria-hidden="true" />
              {t.contact.cv}
            </a>
          </div>
          <dl>
            <div>
              <dt>
                <Mail size={18} aria-hidden="true" />
                {t.contact.email}
              </dt>
              <dd>
                <a href={`mailto:${person.email}`} dir="ltr">
                  {person.email}
                </a>
                <CopyButton className="copy" text={person.email} label={t.contact.copy} done={t.contact.copied} />
              </dd>
            </div>
            <div>
              <dt>
                <Phone size={18} aria-hidden="true" />
                {t.contact.phone}
              </dt>
              <dd>
                <a href={`tel:${person.phone}`} dir="ltr">
                  {person.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>
                <Linkedin size={18} aria-hidden="true" />
                {t.contact.linkedin}
              </dt>
              <dd>
                <a href={person.linkedin} target="_blank" rel="noreferrer" dir="ltr">
                  matan--amar
                </a>
              </dd>
            </div>
            <div>
              <dt>
                <Github size={18} aria-hidden="true" />
                {t.contact.github}
              </dt>
              <dd>
                <a href={person.github} target="_blank" rel="noreferrer" dir="ltr">
                  matan4749
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <footer>
        © {new Date().getFullYear()} {person.name[language].join(" ")}
      </footer>
    </section>
  );
}
