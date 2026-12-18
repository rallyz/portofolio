
import type { Metadata } from "next";
import {
  DotGothic16,
  JetBrains_Mono,
  Zen_Maru_Gothic,
} from "next/font/google";

import { AudioProvider } from "@/components/providers/audio-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const dotGothic = DotGothic16({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "rallyz | Software Engineer",
  description:
    "Software engineer building web applications and backend systems, from data models and APIs to the interfaces people use every day.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

return (
  <html lang="en" suppressHydrationWarning>
    <body
      className={`${dotGothic.variable} ${zenMaru.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <noscript>
        <style>{`[data-entry-gate] { display: none; }`}</style>
      </noscript>
      <LanguageProvider>
        <AudioProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AudioProvider>
      </LanguageProvider>
    </body>
  </html>
);

}
