
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  UserRound,
  ChartNoAxesCombined,
  Settings,
  Mail,
  LogOut,
  Command,
  ChevronRight,
} from "lucide-react";

import { adminLogout } from "../actions";
import NotificationManager from "./NotificationManager";

const navigation = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Projects", href: "/admin/dashboard/projects", icon: FolderKanban },
  { name: "Visitors", href: "/admin/dashboard/users", icon: UserRound },
  { name: "Messages", href: "/admin/dashboard/messages", icon: Mail },
  {
    name: "Analytics",
    href: "/admin/dashboard/analytics",
    icon: ChartNoAxesCombined,
  },
  { name: "Settings", href: "/admin/dashboard/settings", icon: Settings },
];

export default function DashboardSidebar({
  children,
  email,
  unreadCount: initialUnreadCount,
}: {
  children: React.ReactNode;
  email: string;
  unreadCount: number;
}) {
  const pathname = usePathname();

  const [unreadCount, setUnreadCount] = useState(initialUnreadCount);

  const handleUnreadCountChange = useCallback((count: number) => {
    setUnreadCount(count);
  }, []);

  return (
    <div className="min-h-screen bg-[#030405] text-[#ededed]">
      <NotificationManager
        onUnreadCountChange={handleUnreadCountChange}
      />

      {/* Ambient Background Lighting */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-purple-600/[0.09] blur-[150px]" />
        <div className="absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-violet-500/[0.08] blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-fuchsia-500/[0.045] blur-[140px]" />
      </div>

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] border-r border-white/[0.09] bg-gradient-to-b from-[#111315] via-[#090a0b] to-[#050607] shadow-[15px_0_50px_rgba(0,0,0,0.55)] lg:flex lg:flex-col">

        {/* Brand Header */}
        <div className="relative flex h-[104px] shrink-0 items-center gap-4 border-b border-white/[0.08] bg-white/[0.015] px-7 py-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#f5f5f5] via-[#858585] to-[#292929] text-black shadow-[0_0_28px_rgba(255,255,255,0.13)]">
            <Command size={22} strokeWidth={2} />
          </div>

          <div className="min-w-0">
            <p className="text-[13px] font-bold tracking-[0.2em] text-white">
              KAUSHALYA
            </p>

            <p className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.24em] text-white/40">
              Management System
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
            Main Navigation
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              const active =
                item.href === "/admin/dashboard"
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3.5 text-[13px] transition-all duration-300 ${
                    active
                      ? "border-white/20 bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_5px_20px_rgba(0,0,0,0.3)]"
                      : "border-transparent text-white/45 hover:border-white/10 hover:bg-white/[0.045] hover:text-white"
                  }`}
                >
                  {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-r-full bg-gradient-to-b from-white via-gray-400 to-transparent shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                  )}

                  <Icon size={17} strokeWidth={1.8} />

                  <span className="flex-1">{item.name}</span>

                  {item.name === "Messages" && unreadCount > 0 && (
                    <span className="flex h-[21px] min-w-[21px] items-center justify-center rounded-full bg-purple-500 px-1.5 text-[10px] font-bold text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}

                  {active && (
                    <ChevronRight size={14} className="text-white/60" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Account Section */}
        <div className="mt-auto p-5">
          <div className="mb-4 rounded-xl border border-white/[0.12] bg-gradient-to-br from-white/[0.09] via-white/[0.025] to-transparent p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                Account
              </span>

              <span className="h-1.5 w-1.5 rounded-full bg-[#d9e0e7] shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            </div>

            <p className="truncate text-xs font-medium text-white/85">
              {email}
            </p>

            <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
              System Administrator
            </p>
          </div>

          <form action={adminLogout}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl border border-white/[0.07] px-3.5 py-3 text-xs text-white/45 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Area */}
      <div className="relative z-10 lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-white/[0.08] bg-[#08090b]/80 px-5 backdrop-blur-2xl sm:px-8 lg:px-10">
          <div>
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/35">
              Workspace / Administration
            </p>

            <p className="mt-1 text-xs font-medium text-white/75">
              Control Center
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-[11px] text-white/75">{email}</p>

              <p className="mt-1 text-[9px] uppercase tracking-wider text-white/35">
                Administrator
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-white via-[#999] to-[#292929] text-xs font-bold text-black shadow-[0_0_20px_rgba(255,255,255,0.12)]">
              A
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-82px)] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
