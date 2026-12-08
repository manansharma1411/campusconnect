"use client";

import Image from "next/image";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import type { CampusEvent } from "@/types/event";
import { cn } from "@/lib/cn";

interface EventCardProps {
  event: CampusEvent;
  onSelect: (event: CampusEvent) => void;
}

export function EventCard({ event, onSelect }: EventCardProps) {
  const occupancyPercent = Math.min(
    100,
    Math.round(((event.totalSeats - event.seatsAvailable) / event.totalSeats) * 100)
  );
  const isLimitedSeats = event.seatsAvailable <= 25;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1021]/90 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:shadow-[0_20px_50px_-20px_rgba(99,102,241,0.35)]">
      {/* Banner */}
      <div className="relative aspect-16/9 w-full overflow-hidden bg-slate-900">
        <Image
          src={event.bannerSrc}
          alt={event.bannerAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1021] via-[#0B1021]/15 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-[#060913]/75 px-3 py-1 text-xs font-medium text-indigo-200 backdrop-blur-md">
            {event.categoryLabel}
          </span>
        </div>

        <div className="absolute right-3.5 top-3.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#060913]/75 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isLimitedSeats ? "bg-amber-400" : "bg-emerald-400"
              )}
            />
            {event.seatsAvailable} seats left
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1 space-y-2.5">
          <p className="text-xs font-medium text-indigo-300/90">
            {event.organiser}
          </p>
          <h3 className="font-display text-lg font-semibold leading-snug text-slate-50 transition-colors group-hover:text-indigo-200">
            {event.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-400">
            {event.subtitle}
          </p>
        </div>

        {/* Metadata */}
        <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
            <span>{event.dateLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        {/* Seat capacity bar + Action */}
        <div className="mt-4 space-y-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-400">
              <span>Illustrative capacity</span>
              <span className="font-mono text-slate-300">
                {event.seatsAvailable}/{event.totalSeats} open
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                style={{ width: `${occupancyPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelect(event)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
