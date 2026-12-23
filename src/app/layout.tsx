import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import KernelInspector from "@/components/KernelInspector";
import { ModeProvider } from "@/context/ModeContext";
import Footer from "@/components/Footer";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-mode="ambient"
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ModeProvider>
          <Navbar />
          <KernelInspector />
          <div className="flex-1">{children}</div>
          <Footer />
        </ModeProvider>
      </body>
    </html>
  );
}