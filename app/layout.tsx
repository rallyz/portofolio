
import type { Metadata } from "next";
import {
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </body>
  </html>
);

}
