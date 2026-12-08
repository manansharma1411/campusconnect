"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Calendar, Clock, Info, MapPin, Users, X } from "lucide-react";
import type { CampusEvent } from "@/types/event";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface EventDetailsModalProps {
  event: CampusEvent | null;
  onClose: () => void;
}

export function EventDetailsModal({ event, onClose }: EventDetailsModalProps) {
  useEffect(() => {
    if (!event) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0B1021] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-16/9 w-full bg-slate-900">
          <Image
            src={event.bannerSrc}
            alt={event.bannerAlt}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1021] via-[#0B1021]/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="absolute right-4 top-4 rounded-xl border border-white/15 bg-[#060913]/80 p-2 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-5 flex flex-wrap gap-2">
            <Badge variant="accent">{event.categoryLabel}</Badge>
            <Badge variant="warning">Illustrative Sample</Badge>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-indigo-300">
              {event.organiser}
            </p>
            <h3
              id="event-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-slate-50"
            >
              {event.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {event.subtitle}
            </p>
          </div>

          <div className="grid gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-sm text-slate-300 sm:grid-cols-2">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 shrink-0 text-indigo-400" />
              <span>{event.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-indigo-400" />
              <span>{event.timeLabel}</span>
            </div>
            <div className="flex items-center gap-2.5 sm:col-span-2">
              <MapPin className="h-4 w-4 shrink-0 text-violet-400" />
              <span>{event.venue}</span>
            </div>
            <div className="flex items-center gap-2.5 sm:col-span-2">
              <Users className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="font-mono text-xs sm:text-sm">
                {event.seatsAvailable} of {event.totalSeats} illustrative seats
                available
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <Badge key={tag} variant="subtle">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-500/[0.07] p-3.5 text-xs leading-relaxed text-amber-200/90">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p>
              Phase 0 frontend preview: this event card uses sample data.
              Live registration and seat reservations will be enabled in Phase 1.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button variant="primary" size="sm" disabled>
              Registration Opens in Phase 1
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
