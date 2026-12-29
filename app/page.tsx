"use client";

import { useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import AccessibilityMenu from "../components/AccessibilityMenu";
import Brief from "../components/Brief";
import Chat from "../components/Chat";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import { useLanguage } from "../contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<"brief" | "chat" | null>(null);
  const close = () => setOpen(null);

  return (
    <>
      <a className="skip" href="#work">
        {t.nav.skip}
      </a>
      <Nav />
      <main id="top">
        <Hero onBrief={() => setOpen("brief")} />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <AccessibilityMenu />
      <button type="button" className="glass float float-end" onClick={() => setOpen("chat")}>
        <MessageCircleQuestion size={20} aria-hidden="true" />
        {t.chat.open}
      </button>
      <Brief open={open === "brief"} onClose={close} />
      <Chat open={open === "chat"} onClose={close} />
    </>
  );
}
