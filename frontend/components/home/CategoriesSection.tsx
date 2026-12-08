"use client";

import { ArrowRight, Code2, Rocket, Sparkles, Trophy, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { EVENT_CATEGORIES } from "@/lib/events";
import type { EventCategoryId } from "@/types/event";
import { cn } from "@/lib/cn";

const CATEGORY_ICON_MAP = {
  Code2,
  Sparkles,
  Trophy,
  Wrench,
  Rocket,
} as const;

interface CategoriesSectionProps {
  onSelectCategory: (category: EventCategoryId) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  const handleCategoryClick = (categoryId: EventCategoryId) => {
    onSelectCategory(categoryId);
    const eventsEl = document.getElementById("events");
    if (eventsEl) {
      eventsEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="categories"
      className="border-y border-white/[0.06] bg-[#080C1B]/60 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Categories"
          title="Every corner of campus life"
          description="From deep-dive developer labs to cultural nights and founder pitches—find events tailored to your interests."
          align="center"
        />

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {EVENT_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICON_MAP[category.iconName];
            return (
              <StaggerItem key={category.id}>
                <button
                  type="button"
                  onClick={() => handleCategoryClick(category.id)}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1021]/90 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#0F162E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                >
                  <div>
                    <div
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br border border-white/10",
                        category.accentClass
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-slate-50">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] font-medium text-slate-400 group-hover:text-indigo-300">
                    <span>{category.eventCountLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}
