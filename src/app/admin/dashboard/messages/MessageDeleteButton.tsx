
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2, X, AlertTriangle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function MessageDeleteButton({
  messageId,
}: {
  messageId: string;
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  async function handleDelete() {
    setError("");

    const supabase = createClient();

    const { error: deleteError } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", messageId);

    if (deleteError) {
      setError("Failed to delete this message. Please try again.");
      return;
    }

    setIsOpen(false);

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setError("");
          setIsOpen(true);
        }}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-300 transition hover:border-red-400/40 hover:bg-red-500/20 hover:text-red-200"
        aria-label="Delete message"
        title="Delete message"
      >
        <Trash2 size={15} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !isPending && setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-message-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111315] p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-300">
                <AlertTriangle size={20} />
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isPending}
                className="text-white/40 transition hover:text-white disabled:opacity-50"
                aria-label="Close confirmation"
              >
                <X size={19} />
              </button>
            </div>

            <h2
              id="delete-message-title"
              className="text-lg font-semibold text-white"
            >
              Delete this message?
            </h2>

            <p className="mt-2 text-xs leading-6 text-white/45">
              This message will be permanently deleted from your inbox.
              This action cannot be undone.
            </p>

            {error && (
              <p className="mt-4 rounded-lg border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
                {error}
              </p>
            )}

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isPending}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[11px] text-white/65 transition hover:bg-white/[0.08] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  startTransition(handleDelete);
                }}
                disabled={isPending}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-[11px] font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={14} />
                {isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
