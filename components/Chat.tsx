"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { person } from "../lib/content";
import Sheet from "./Sheet";

interface Message {
  from: "visitor" | "assistant";
  text: string;
  failed?: boolean;
}

export default function Chat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, waiting]);

  const add = (...items: Message[]) => setMessages((current) => [...current, ...items]);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const message = draft.trim();
    if (!message || waiting) return;
    setDraft("");
    add({ from: "visitor", text: message });
    setWaiting(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();
      if (!response.ok || !data.response) throw new Error("No answer");
      add({ from: "assistant", text: data.response });
    } catch {
      add({ from: "assistant", text: t.chat.error, failed: true });
    } finally {
      setWaiting(false);
    }
  };

  return (
    <Sheet open={open} onClose={onClose} title={t.chat.title} closeLabel={t.brief.close}>
      <p className="chat-intro">{t.chat.intro}</p>
      <div className="chat-log" role="log" aria-label={t.chat.log}>
        {messages.map((message, index) => (
          <p key={index} className="bubble" data-from={message.from} dir="auto">
            {message.text}
            {message.failed && (
              <>
                {" "}
                <a href={person.whatsapp} target="_blank" rel="noreferrer" dir="ltr">
                  {person.phone}
                </a>
              </>
            )}
          </p>
        ))}
        {waiting && (
          <p className="bubble" data-from="assistant">
            {t.chat.thinking}…
          </p>
        )}
        <div ref={end} />
      </div>
      <div className="quick">
        {t.chat.quick.map(({ q, a }) => (
          <button
            key={q}
            type="button"
            onClick={() => add({ from: "visitor", text: q }, { from: "assistant", text: a })}
          >
            {q}
          </button>
        ))}
      </div>
      <form className="chat-form" onSubmit={send}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={t.chat.placeholder}
          aria-label={t.chat.placeholder}
          maxLength={500}
          enterKeyHint="send"
        />
        <button type="submit" className="round" aria-label={t.chat.send} disabled={!draft.trim() || waiting}>
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      </form>
    </Sheet>
  );
}
