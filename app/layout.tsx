import type { Metadata, Viewport } from "next";
import { Assistant, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "../contexts/LanguageContext";

const sans = Assistant({
  variable: "--font-assistant",
  subsets: ["latin", "hebrew"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["500"],
});

const title = "מתן עמר, מהנדס תוכנה";
const description =
  "מתן עמר, מהנדס תוכנה: פיתוח ווב, מובייל ואוטומציה. ניסיון, פרויקטים חיים ויצירת קשר.";

export const metadata: Metadata = {
  title,
  description,
  appleWebApp: { capable: true, statusBarStyle: "default", title: "מתן עמר" },
  formatDetection: { telephone: false },
  openGraph: { type: "website", siteName: title, title, description },
  icons: { icon: "/icon.jpg", apple: "/apple-icon.jpg" },
};

export const viewport: Viewport = { themeColor: "#c3c7cd", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
