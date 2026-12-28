
"use client";

import { usePathname } from "next/navigation";

import Navbar from "@/components/Navbar";
import KernelInspector from "@/components/KernelInspector";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAdminPage = pathname.startsWith("/admin");

  // Admin pages should not use public portfolio layout.
  if (isAdminPage) {
    return <>{children}</>;
  }

  // Public portfolio layout.
  return (
    <>
    
      <SmoothScroll />
      <Navbar />
      <KernelInspector />

      <div className="flex-1">{children}</div>

      <Footer />
    </>
  );
}
