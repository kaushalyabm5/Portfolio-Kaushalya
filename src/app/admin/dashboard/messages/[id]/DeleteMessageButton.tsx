
"use client";

import { useState } from "react";
import { Trash2, X, AlertTriangle } from "lucide-react";

export default function DeleteMessageButton({
  action,
}: {
  action: () => Promise<void>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);

    try {
      await action();
    } finally {
      setIsDeleting(false);
      setIsOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-[11px] font-medium text-red-300 transition hover:bg-red-500/20"
      >
        <Trash2 size={15} />
        Delete Message
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111315] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-300">
                <AlertTriangle size={20} />
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isDeleting}
                className="text-white/40 transition hover:text-white"
                aria-label="Close confirmation"
              >
                <X size={19} />
              </button>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Delete this message?
            </h2>

            <p className="mt-2 text-xs leading-6 text-white/45">
              This message will be permanently deleted from your inbox.
              This action cannot be undone.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isDeleting}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[11px] text-white/65 transition hover:bg-white/[0.08] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-[11px] font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={14} />
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
