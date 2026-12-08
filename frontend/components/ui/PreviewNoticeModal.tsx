"use client";

import { useEffect } from "react";
import { Info, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface PreviewNoticeModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  onClose: () => void;
}

export function PreviewNoticeModal({
  isOpen,
  title,
  description,
  onClose,
}: PreviewNoticeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-notice-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/12 bg-[#0B1021] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <X className="h-4 w-4" />
        </button>

        <Badge variant="warning" className="mb-4">
          <Info className="h-3.5 w-3.5" />
          Phase 0 Frontend Preview
        </Badge>

        <h3
          id="preview-notice-title"
          className="font-display text-lg font-semibold text-slate-50"
        >
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Got it
          </Button>
          <Button href="#events" size="sm" onClick={onClose}>
            Browse Sample Events
          </Button>
        </div>
      </div>
    </div>
  );
}
