
import Link from "next/link";
import {
  Mail,
  MailOpen,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
  Inbox,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import MessageDeleteButton from "./MessageDeleteButton";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  project_type: string;
  message: string;
  status: "unread" | "read" | "replied";
  created_at: string;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Colombo",
  }).format(new Date(date));
}

function StatusBadge({ status }: { status: ContactMessage["status"] }) {
  const styles = {
    unread: "border-purple-400/25 bg-purple-500/10 text-purple-300",
    read: "border-white/15 bg-white/[0.06] text-white/55",
    replied: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-medium uppercase tracking-wider ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  description,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#202326] via-[#111315] to-[#08090a] p-5 shadow-[0_15px_45px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-white/45">{title}</p>
          <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
          <p className="mt-2 text-[10px] text-white/30">{description}</p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white/70">
          <Icon size={19} strokeWidth={1.6} />
        </div>
      </div>
    </div>
  );
}

export default async function MessagesPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("contact_messages")
    .select(
      "id, name, email, project_type, message, status, created_at"
    )
    .order("created_at", { ascending: false });

  const messages = (data ?? []) as ContactMessage[];

  const unreadCount = messages.filter(
    (message) => message.status === "unread"
  ).length;

  const readCount = messages.filter(
    (message) => message.status === "read"
  ).length;

  const repliedCount = messages.filter(
    (message) => message.status === "replied"
  ).length;

  return (
    <div className="mx-auto max-w-[1500px]">
      {/* Heading */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/70" />
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/50">
            Communication Center
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="bg-gradient-to-b from-white via-[#dedede] to-[#777] bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
              Contact Messages
            </h1>

            <p className="mt-3 text-xs text-white/40 sm:text-sm">
              Your portfolio inbox. Open a message to view complete details.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3">
            <Inbox size={15} className="text-white/60" />
            <span className="text-[11px] text-white/70">
              {messages.length} Total Messages
            </span>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Unread Messages"
          value={unreadCount}
          icon={Mail}
          description="Waiting for your attention"
        />

        <StatCard
          title="Read Messages"
          value={readCount}
          icon={MailOpen}
          description="Messages you have viewed"
        />

        <StatCard
          title="Replied Messages"
          value={repliedCount}
          icon={CheckCircle2}
          description="Messages you have responded to"
        />
      </section>

      {/* Inbox */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#191c1f] via-[#0e1012] to-[#08090a] shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] px-6 py-6 sm:px-8">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-semibold text-white/90">
                Inbox
              </h2>

              {unreadCount > 0 && (
                <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-2.5 py-1 text-[9px] font-medium text-purple-300">
                  {unreadCount} New
                </span>
              )}
            </div>

            <p className="mt-2 text-[10px] text-white/35">
              Select a message to view its complete details.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-white/40">
            <Clock3 size={14} />
            Latest messages first
          </div>
        </div>

        {error ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm text-red-300">
              Failed to load contact messages.
            </p>
            <p className="mt-2 text-[11px] text-white/35">
              Please check your database connection and permissions.
            </p>
          </div>
        ) : messages.length > 0 ? (
          <div className="divide-y divide-white/[0.07]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`group flex items-start gap-4 px-6 py-5 transition duration-200 hover:bg-white/[0.045] sm:px-8 ${
                  message.status === "unread"
                    ? "bg-purple-500/[0.035]"
                    : ""
                }`}
              >
                {/* Message link */}
                <Link
                  href={`/admin/dashboard/messages/${message.id}`}
                  className="flex min-w-0 flex-1 items-start gap-4"
                >
                  {/* Avatar / Message icon */}
                  <div
                    className={`relative mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      message.status === "unread"
                        ? "border-purple-400/25 bg-purple-500/10 text-purple-300"
                        : "border-white/15 bg-white/[0.06] text-white/55"
                    }`}
                  >
                    {message.status === "unread" ? (
                      <Mail size={18} />
                    ) : (
                      <MailOpen size={18} />
                    )}

                    {message.status === "unread" && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#111315] bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.7)]" />
                    )}
                  </div>

                  {/* Message information */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <h3
                          className={`truncate text-sm ${
                            message.status === "unread"
                              ? "font-semibold text-white"
                              : "font-medium text-white/75"
                          }`}
                        >
                          {message.name}
                        </h3>

                        <StatusBadge status={message.status} />
                      </div>

                      <span className="shrink-0 text-[10px] text-white/35">
                        {formatDate(message.created_at)}
                      </span>
                    </div>

                    <p className="mt-1 break-all text-[10px] text-white/40">
                      {message.email}
                    </p>

                    <p className="mt-2 text-[10px] text-white/35">
                      {message.project_type}
                    </p>

                    <p
                      className={`mt-3 line-clamp-2 break-words text-xs leading-5 ${
                        message.status === "unread"
                          ? "font-medium text-white/75"
                          : "text-white/45"
                      }`}
                    >
                      {message.message}
                    </p>

                    <div className="mt-4 flex items-center justify-end">
                      <span className="inline-flex items-center gap-2 text-[10px] font-medium text-white/40 transition group-hover:text-white/80">
                        View Details
                        <ArrowUpRight
                          size={13}
                          className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Delete button outside the Link */}
                <div className="mt-1 shrink-0">
                  <MessageDeleteButton messageId={message.id} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-white/50">
              <Inbox size={24} />
            </div>

            <h3 className="mt-5 text-sm font-medium text-white/85">
              Your inbox is empty
            </h3>

            <p className="mt-2 text-[11px] text-white/35">
              New contact form submissions will appear here.
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
        <p className="text-[9px] uppercase tracking-[0.2em] text-white/25">
          KAUSHALYA / MESSAGES
        </p>

        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2 text-[10px] text-white/40 transition hover:text-white"
        >
          Back to Overview
          <ArrowUpRight size={13} />
        </Link>
      </footer>
    </div>
  );
}
