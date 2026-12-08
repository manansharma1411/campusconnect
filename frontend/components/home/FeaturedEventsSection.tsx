"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { EventCard } from "@/components/home/EventCard";
import { EventDetailsModal } from "@/components/home/EventDetailsModal";
import { EVENT_CATEGORIES, FEATURED_EVENTS } from "@/lib/events";
import type { CampusEvent, EventCategoryId } from "@/types/event";
import { cn } from "@/lib/cn";

interface FeaturedEventsSectionProps {
  activeCategory: EventCategoryId | "all";
  onCategoryChange: (category: EventCategoryId | "all") => void;
}

export function FeaturedEventsSection({
  activeCategory,
  onCategoryChange,
}: FeaturedEventsSectionProps) {
  const [selectedEvent, setSelectedEvent] = useState<CampusEvent | null>(null);

  const filteredEvents =
    activeCategory === "all"
      ? FEATURED_EVENTS
      : FEATURED_EVENTS.filter((event) => event.category === activeCategory);

  return (
    <section id="events" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured Events"
          title="Upcoming across VIT Bhopal"
          description="Explore a curated preview of campus conferences, workshops, cultural nights, and club tournaments."
          rightSlot={
            <Badge variant="warning">
              <Info className="h-3.5 w-3.5" />
              Illustrative Sample Data
            </Badge>
          }
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter sample events by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => onCategoryChange("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400",
              activeCategory === "all"
                ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-100"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
            )}
          >
            All Events
          </button>
          {EVENT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400",
                activeCategory === category.id
                  ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-100"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Event Cards Grid */}
        <StaggerGrid
          key={activeCategory}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredEvents.map((event) => (
            <StaggerItem key={event.id} className="h-full">
              <EventCard event={event} onSelect={setSelectedEvent} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
