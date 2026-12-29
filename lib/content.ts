export type Language = "he" | "en";
export type Localized = Record<Language, string>;

export const person = {
  name: { he: ["מתן", "עמר"], en: ["Matan", "Amar"] },
  email: "Matan4749@gmail.com",
  phone: "054-5993085",
  whatsapp: "https://wa.me/972545993085",
  linkedin: "https://linkedin.com/in/matan--amar",
  github: "https://github.com/matan4749",
  cv: "/Matan_Amar_CV_EN.pdf",
};

export interface Project {
  id: string;
  kind: "client" | "product";
  title: Localized;
  summary: Localized;
  tech: string[];
  source: string;
  /** Set only when the site is online and allows embedding. It opens inside the phone. */
  live?: string;
}

export const projects: Project[] = [
  {
    id: "lawyer",
    kind: "client",
    title: { he: "יצחק כהן, עו״ד", en: "Yitzhak Cohen" },
    summary: {
      he: "אתר למשרד עורכי דין ונוטריון, עם ביקורות מגוגל שמתעדכנות לבד ותפריט נגישות.",
      en: "A site for a law and notary office, with Google reviews that refresh on their own and an accessibility panel.",
    },
    tech: ["JavaScript", "REST APIs", "HTML5", "CSS3"],
    source: "https://github.com/matan4749/Yitzhak_Cohen_Lawyer",
    live: "https://www.itzikcohen.xyz",
  },
  {
    id: "hodaya",
    kind: "client",
    title: { he: "הודיה", en: "Hodaya" },
    summary: {
      he: "אתר לאחות ויועצת הנקה, עם פנייה ישירה בוואטסאפ או בטלפון.",
      en: "A site for a nurse and lactation consultant, with direct contact by WhatsApp or phone.",
    },
    tech: ["JavaScript", "HTML5", "CSS3"],
    source: "https://github.com/matan4749/hodaya",
    live: "https://matan4749.github.io/hodaya/",
  },
  {
    id: "signifik",
    kind: "product",
    title: { he: "Signifik", en: "Signifik" },
    summary: {
      he: "מערכת SaaS מלאה לבניית דפי נחיתה בלי קוד, עם הרשמה, מנויים ולוח ניהול.",
      en: "A full SaaS platform for building landing pages without code, with sign-up, subscriptions and a dashboard.",
    },
    tech: ["Next.js", "Firebase", "REST APIs"],
    source: "https://github.com/matan4749/Signifik",
    live: "https://signifik.xyz",
  },
  {
    id: "shopping",
    kind: "product",
    title: { he: "רשימת קניות", en: "Shopping List" },
    summary: {
      he: "אפליקציית PWA משפחתית לרשימת קניות, שמסתנכרנת בזמן אמת בין כל המכשירים.",
      en: "A family shopping list PWA that syncs in real time across devices.",
    },
    tech: ["Firebase", "JavaScript"],
    source: "https://github.com/matan4749/shopping",
    live: "https://matan4749.github.io/shopping/",
  },
  {
    id: "bein",
    kind: "product",
    title: { he: "בין השורות", en: "Between Lines" },
    summary: {
      he: "מעלים צ'אט מוואטסאפ ומקבלים סטטיסטיקה ודוח AI על השיחה.",
      en: "Upload a WhatsApp chat and get statistics and an AI report on the conversation.",
    },
    tech: ["JavaScript", "LLMs", "HTML5", "CSS3"],
    source: "https://github.com/matan4749/bein-hashurot",
    live: "https://matan4749.github.io/bein-hashurot/",
  },
  {
    id: "renovations",
    kind: "product",
    title: { he: "Renovations", en: "Renovations" },
    summary: {
      he: "אתר תדמית רספונסיבי לעסק שיפוצים, עם גלריה ומחירון.",
      en: "A responsive website for a renovation business, with a gallery and a price list.",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    source: "https://github.com/matan4749/renovations",
    live: "https://matan4749.github.io/renovations/",
  },
  {
    id: "devduel",
    kind: "product",
    title: { he: "DevDuel", en: "DevDuel" },
    summary: {
      he: "בוט טלגרם לתרגול שאלות תכנות, עם רמזים ממודל שפה.",
      en: "A Telegram bot for practising programming questions, with hints from an LLM.",
    },
    tech: ["Python", "LLMs", "REST APIs"],
    source: "https://github.com/matan4749/hiring-hero-bot",
  },
  {
    id: "room8",
    kind: "product",
    title: { he: "Room-8", en: "Room-8" },
    summary: {
      he: "אפליקציה למציאת שותפים לדירה, עם אלגוריתם התאמה.",
      en: "A roommate-finding app with a matching algorithm.",
    },
    tech: ["React Native", "Firebase"],
    source: "https://github.com/matan4749/Room-8",
  },
  {
    id: "schovid",
    kind: "product",
    title: { he: "Schovid", en: "Schovid" },
    summary: {
      he: "מערכת לניהול בית ספר, עם הרשאות לפי תפקיד.",
      en: "A school management platform with role-based access control.",
    },
    tech: ["React Native", "Firebase"],
    source: "https://github.com/matan4749/Project_team6",
  },
  {
    id: "thinkwell",
    kind: "product",
    title: { he: "ThinkWell", en: "ThinkWell" },
    summary: {
      he: "משחק טיפולי להתמודדות עם חרדה.",
      en: "A therapeutic game for anxiety treatment.",
    },
    tech: ["Unity", "C#"],
    source: "https://github.com/matan4749/teem_2",
  },
];

export interface Milestone {
  id: string;
  years: Localized;
  title: Localized;
  place: Localized;
  detail?: Localized;
}

export const experience: Milestone[] = [
  {
    id: "magshimim",
    years: { he: "2026 עד היום", en: "2026 to present" },
    title: { he: "מנהל הדרכה, מחוז דרום", en: "Training manager, Southern District" },
    place: { he: "מגשימים, המרכז לחינוך סייבר", en: "Magshimim, National Cyber Education Center" },
    detail: {
      he: "מנהל את תוכנית הסייבר מגשימים במחוז ומוביל צוות מדריכים. אחראי על תכנון ההדרכה, ראיונות מקצועיים והכשרת מדריכים חדשים.",
      en: "Run the Magshimim cyber program in the district and lead a team of instructors. Responsible for curriculum delivery, professional interviews and onboarding new instructors.",
    },
  },
  {
    id: "tapuach",
    years: { he: "2024 עד היום", en: "2024 to present" },
    title: { he: "מדריך טכנולוגיה, Python ו־OOP", en: "Technology instructor, Python and OOP" },
    place: { he: "עמותת תפוח", en: "Tapuach, youth advancement non-profit" },
    detail: {
      he: "מלמד בני נוער קורסים מתקדמים ב־Python ובתכנות מונחה עצמים.",
      en: "Teach youth advanced courses in Python and object-oriented programming.",
    },
  },
  {
    id: "hms",
    years: { he: "2022–2023", en: "2022–2023" },
    title: { he: "מפתח RPA", en: "RPA developer" },
    place: { he: "HMS", en: "HMS" },
    detail: {
      he: "יותר מ־15 אוטומציות ב־UiPath שמחברות REST APIs, מסדי נתונים ואקסל. צינורות ETL שמעבדים מעל 10,000 רשומות ביום, באמינות של יותר מ־95%.",
      en: "More than 15 UiPath automations connecting REST APIs, databases and Excel. ETL pipelines processing over 10,000 records a day with 95%+ reliability.",
    },
  },
  {
    id: "army",
    years: { he: "2014–2017", en: "2014–2017" },
    title: { he: "לוחם ומפקד", en: "Combat soldier and commander" },
    place: { he: "חטיבת גבעתי, צה״ל", en: "Givati Brigade, IDF" },
    detail: {
      he: "לקראת סוף השירות הייתי הקשר של המג״ד. קיבלתי תעודת הצטיינות ממפקד החטיבה. ב־2023–2025 שירתי במילואים בחטיבה.",
      en: "Toward the end of my service I was the battalion commander's radio operator. Received the Brigade Commander's Certificate of Excellence. Served in the brigade's reserves in 2023–2025.",
    },
  },
];

export const education: Milestone[] = [
  {
    id: "google",
    years: { he: "2026", en: "2026" },
    title: { he: "AI Developers Boost", en: "AI Developers Boost" },
    place: { he: "Google Reichman Tech School", en: "Google Reichman Tech School" },
  },
  {
    id: "sce",
    years: { he: "2018–2022", en: "2018–2022" },
    title: { he: "תואר ראשון בהנדסת תוכנה", en: "BSc in software engineering" },
    place: { he: "המכללה להנדסה סמי שמעון (SCE), באר שבע", en: "Sami Shamoon College of Engineering (SCE), Beer Sheva" },
  },
];

export const skills: { id: string; group: Localized; items: string[] }[] = [
  {
    id: "development",
    group: { he: "פיתוח", en: "Development" },
    items: ["JavaScript", "React Native", "Next.js", "HTML5", "CSS3", "C#", "Python", "SQL"],
  },
  {
    id: "automation",
    group: { he: "אוטומציה וחיבורים", en: "Automation and integration" },
    items: ["UiPath", "REST APIs", "JSON", "ETL", "Firebase", "Webhooks"],
  },
  {
    id: "tools",
    group: { he: "כלים", en: "Tools" },
    items: ["Git", "Jira", "NPM", "Excel", "Android Studio", "Unity", "LLMs"],
  },
];

/** The rest of the public repositories, shown as a plain list. */
export const repositories: { name: string; title: Localized; summary: Localized }[] = [
  {
    name: "react-ecommerce-store",
    title: { he: "ShopHub", en: "ShopHub" },
    summary: { he: "חנות אונליין עם סינון, עגלה ותהליך הזמנה", en: "Online store with filters, a cart and checkout" },
  },
  {
    name: "resume-landing-generator",
    title: { he: "מחולל דפי קורות חיים", en: "Resume page generator" },
    summary: { he: "הופך טופס לדף נחיתה אישי, עם שרת ומסד נתונים", en: "Turns a form into a personal landing page, with a server and database" },
  },
  {
    name: "bikur-bayit",
    title: { he: "ביקור בית ליולדת", en: "Postnatal home visit" },
    summary: { he: "אתר מידע ליולדות עם טופס קביעת ביקור לדוגמה", en: "Information site for new mothers, with a demo booking form" },
  },
  {
    name: "weather-dashboard",
    title: { he: "מזג אוויר", en: "Weather dashboard" },
    summary: { he: "תנאים נוכחיים ותחזית לחמישה ימים לכל עיר", en: "Current conditions and a five-day forecast for any city" },
  },
  {
    name: "task-manager-app",
    title: { he: "ניהול משימות", en: "Task manager" },
    summary: { he: "משימות עם קטגוריות וסינון, נשמרות בדפדפן", en: "Tasks with categories and filters, saved in the browser" },
  },
  {
    name: "markdown-notes",
    title: { he: "פתקי Markdown", en: "Markdown notes" },
    summary: { he: "עורך פתקים עם תצוגה מקדימה חיה", en: "A note editor with live preview" },
  },
  {
    name: "color-palette-generator",
    title: { he: "מחולל צבעים", en: "Palette generator" },
    summary: { he: "יוצר פלטות צבעים ומעתיק קוד בלחיצה", en: "Generates colour palettes and copies codes in one click" },
  },
  {
    name: "matan-portfolio",
    title: { he: "האתר הזה", en: "This site" },
    summary: { he: "Next.js, TypeScript ו־Framer Motion", en: "Next.js, TypeScript and Framer Motion" },
  },
];
