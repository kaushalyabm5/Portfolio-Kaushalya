
'use client'

import { usePathname } from 'next/navigation'

import Navbar from '@/components/Navbar'
import KernelInspector from '@/components/KernelInspector'
import Footer from '@/components/Footer'

export default function SiteShell({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const isAdminPage = pathname.startsWith('/admin')

  // Admin pages should not display the public portfolio layout.
  if (isAdminPage) {
    return <>{children}</>
  }

  // Public portfolio layout.
  return (
    <>
      <Navbar />
      <KernelInspector />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  )
}
