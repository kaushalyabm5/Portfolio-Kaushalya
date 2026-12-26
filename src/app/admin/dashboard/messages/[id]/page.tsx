
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  MailOpen,
  UserRound,
  Clock3,
  BriefcaseBusiness,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import DeleteMessageButton from "./DeleteMessageButton";
import { notFound, redirect } from "next/navigation";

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
    dateStyle: "full",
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
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default async function MessageDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    notFound();
  }

  const message = data as ContactMessage;

  // Automatically mark an unread message as read when opened.
  if (message.status === "unread") {
    const { error: updateError } = await supabase
      .from("contact_messages")
      .update({ status: "read" })
      .eq("id", message.id)
      .eq("status", "unread");

    if (!updateError) {
      message.status = "read";
    }
  }

  async function markAsReplied() {
    "use server";

    const supabase = await createClient();

    const { data: authData } = await supabase.auth.getClaims();

    if (!authData?.claims?.sub) {
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", authData.claims.sub)
      .maybeSingle();

    if (profile?.role !== "admin") {
      return;
    }

    await supabase
      .from("contact_messages")
      .update({ status: "replied" })
      .eq("id", id);
  }


    async function deleteMessage() {
    "use server";

    const supabase = await createClient();

    const { data: authData } = await supabase.auth.getClaims();

    if (!authData?.claims?.sub) {
      redirect("/admin/login");
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", authData.claims.sub)
      .maybeSingle();

    if (profile?.role !== "admin") {
      redirect("/admin/login");
    }

    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      throw new Error("Failed to delete the message.");
    }

    redirect("/admin/dashboard/messages");
  }

  return (
    <div className="mx-auto max-w-[1100px]">
      {/* Back navigation */}
      <Link
        href="/admin/dashboard/messages"
        className="mb-8 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-white"
      >
        <ArrowLeft size={15} />
        Back to Messages
      </Link>

      {/* Heading */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/70" />
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/50">
            Communication Center / Message Details
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="bg-gradient-to-b from-white via-[#dedede] to-[#777] bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
              Message Details
            </h1>
            <p className="mt-3 text-xs text-white/40">
              Complete information about this contact submission.
            </p>
          </div>

          <StatusBadge status={message.status} />
        </div>
      </div>

      {/* Sender information */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#191c1f] via-[#0e1012] to-[#08090a] shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="border-b border-white/[0.09] px-6 py-6 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-white/70">
              <UserRound size={21} />
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Sender
              </p>
              <h2 className="mt-1 text-base font-semibold text-white/90">
                {message.name}
              </h2>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-2 sm:px-8 sm:py-7">
          <div className="flex items-start gap-3">
            <Mail size={17} className="mt-0.5 text-white/40" />
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Email Address
              </p>
              <a
                href={`mailto:${message.email}`}
                className="mt-2 block break-all text-xs text-white/80 transition hover:text-white"
              >
                {message.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <BriefcaseBusiness size={17} className="mt-0.5 text-white/40" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Project Type
              </p>
              <p className="mt-2 text-xs text-white/80">
                {message.project_type}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <Clock3 size={17} className="mt-0.5 text-white/40" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Received Date & Time
              </p>
              <p className="mt-2 text-xs text-white/80">
                {formatDate(message.created_at)}
              </p>
              <p className="mt-1 text-[9px] text-white/30">
                Sri Lanka Standard Time (UTC+5:30)
              </p>
            </div>
          </div>
        </div>

        {/* Message content */}
        <div className="border-t border-white/[0.09] p-6 sm:px-8 sm:py-7">
          <div className="mb-5 flex items-center gap-3">
            <MessageSquare size={17} className="text-white/45" />
            <h3 className="text-xs font-semibold text-white/85">
              Message Content
            </h3>
          </div>

          <div className="rounded-xl border border-white/[0.09] bg-black/25 p-5 sm:p-6">
            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-white/75">
              {message.message}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.09] bg-white/[0.02] px-6 py-5 sm:px-8">
  <div className="text-[10px] text-white/30">
    Message ID: {message.id}
  </div>

  <div className="flex flex-wrap items-center gap-3">
    {message.status !== "replied" ? (
      <form action={markAsReplied}>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-[11px] font-medium text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <CheckCircle2 size={15} />
          Mark as Replied
        </button>
      </form>
    ) : (
      <span className="inline-flex items-center gap-2 text-[11px] text-emerald-300">
        <CheckCircle2 size={15} />
        This message has been replied to.
      </span>
    )}

    <DeleteMessageButton action={deleteMessage} />
  </div>
</div>
      </section>

      {/* Bottom navigation */}
      <div className="mt-8 flex justify-between border-t border-white/[0.08] pt-6">
        <Link
          href="/admin/dashboard/messages"
          className="inline-flex items-center gap-2 text-[10px] text-white/45 transition hover:text-white"
        >
          <Mail size={14} />
          Return to Inbox
        </Link>

        <Link
          href={`mailto:${message.email}`}
          className="inline-flex items-center gap-2 text-[10px] text-white/65 transition hover:text-white"
        >
          <MailOpen size={14} />
          Reply via Email
        </Link>
      </div>
    </div>
  );
}
