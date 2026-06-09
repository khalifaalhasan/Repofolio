import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/contexts/LanguageContext";
import type { Lang } from "@/i18n/translations";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Repofolio — GitHub-Powered Portfolio Generator",
  description:
    "Build your developer portfolio in seconds. No database required. Run the CLI, connect GitHub, and deploy.",
  keywords: ["portfolio", "github", "cli", "developer", "nextjs", "repofolio"],
  openGraph: {
    title: "Repofolio — GitHub-Powered Portfolio Generator",
    description: "Build your developer portfolio in seconds. No database required.",
    type: "website",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("lang")?.value;
  const initialLang: Lang = langCookie === "id" ? "id" : "en";

  return (
    <html lang={initialLang} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[#0E0E10] text-[#F2F2F7] antialiased">
        <LanguageProvider initialLang={initialLang}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
