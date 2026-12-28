
import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

import "./globals.css";

import { ModeProvider } from "@/context/ModeContext";
import SiteShell from "@/components/SiteShell";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kernel-mono",
});

export const metadata: Metadata = {
  title: "Kaushalya | Portfolio",
  description: "3D dual-mode AI & software engineering portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-mode="ambient"
      suppressHydrationWarning
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="system-mode-init" strategy="beforeInteractive">
          {`
            try {
              const savedMode = localStorage.getItem("kaushalya-system-mode");

              document.documentElement.setAttribute(
                "data-mode",
                savedMode === "kernel" ? "kernel" : "ambient"
              );
            } catch {
              document.documentElement.setAttribute(
                "data-mode",
                "ambient"
              );
            }
          `}
        </Script>

        <ModeProvider>
          <SiteShell>{children}</SiteShell>
        </ModeProvider>

        <GoogleAnalytics gaId="G-64C5SB2WZ8" />
      </body>
    </html>
  );
}
