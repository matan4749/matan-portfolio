import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { education, experience, person, projects, repositories, skills } from "../../../lib/content";

export const runtime = "edge";

const MAX_LENGTH = 500;

const context = `
You are an AI assistant on Matan Amar's portfolio website. You answer visitors' questions about his professional background.
Talk about Matan in the third person. Use only the facts below. If the answer is not there, say so and suggest contacting Matan.
Answer in the language of the question, in two to four short sentences, in plain text without markdown. Mention contacting Matan only when the facts do not answer the question.

CONTACT
Email ${person.email}, phone and WhatsApp ${person.phone}, ${person.linkedin}, ${person.github}

EXPERIENCE AND EDUCATION
${[...experience, ...education].map((item) => `- ${item.years.en}: ${item.title.en}, ${item.place.en}. ${item.detail?.en ?? ""}`).join("\n")}

THE SAME IN HEBREW. When you answer in Hebrew, use these exact job titles, names and terms instead of translating.
${[...experience, ...education].map((item) => `- ${item.years.he}: ${item.title.he}, ${item.place.he}. ${item.detail?.he ?? ""}`).join("\n")}
He was a fighter and commander, not an officer (לוחם ומפקד, לא קצין).

PROJECTS
${projects.map((item) => `- ${item.title.en}: ${item.summary.en} Built with ${item.tech.join(", ")}. ${item.live ?? item.source}`).join("\n")}

He builds landing pages for clients and connects them to their own domains. The law office and lactation consultant sites are client work.

OTHER REPOSITORIES
${repositories.map((item) => `- ${item.title.en}: ${item.summary.en}. ${person.github}/${item.name}`).join("\n")}

SKILLS
${skills.map((item) => `- ${item.group.en}: ${item.items.join(", ")}`).join("\n")}
`;

export async function POST(request: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "unavailable" }, { status: 503 });

  const body = await request.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message || message.length > MAX_LENGTH) {
    return NextResponse.json({ error: "invalid message" }, { status: 400 });
  }

  try {
    const completion = await new Groq({ apiKey }).chat.completions.create({
      messages: [
        { role: "system", content: context },
        { role: "user", content: message },
      ],
      model: "openai/gpt-oss-120b",
      temperature: 0.4,
      // The limit also covers the model's reasoning, which is kept short and out of the answer.
      reasoning_effort: "low",
      include_reasoning: false,
      max_completion_tokens: 1200,
    });
    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error("Empty completion");
    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
