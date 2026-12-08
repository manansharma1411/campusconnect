"use client";

import { useState } from "react";
import { ArrowRight, CalendarCheck2, Layers, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { PreviewNoticeModal } from "@/components/ui/PreviewNoticeModal";

const ORGANISER_HIGHLIGHTS = [
  {
    icon: Layers,
    title: "Structured Event Pages",
    description: "Publish clean banners, schedules, and venue details in minutes.",
  },
  {
    icon: CalendarCheck2,
    title: "Capacity & Check-in Ready",
    description: "Designed for transparent seat limits and smooth event-day flow.",
  },
  {
    icon: ShieldCheck,
    title: "Chapter Verification",
    description: "Tailored for GDG on Campus, student clubs, and official societies.",
  },
];

export function OrganiserSection() {
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);

  return (
    <section id="organisers" className="pb-20 pt-4 sm:pb-28">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-[#0F1631] via-[#0B1021] to-[#120E29] p-8 sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-[100px]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <Badge variant="accent">For Student Chapters &amp; Clubs</Badge>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
                  Hosting a workshop, hackathon, or flagship summit?
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
                  Give your club events a dedicated, modern home on campus.
                  CampusConnect helps GDG on Campus and VIT Bhopal chapters
                  showcase upcoming sessions without scattered links or cluttered
                  forms.
                </p>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setIsNoticeOpen(true)}
                  >
                    Organise an Event
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <span className="text-xs text-slate-400">
                    Organiser onboarding opens in upcoming phases.
                  </span>
                </div>
              </div>

              <div className="grid gap-3.5 lg:col-span-5">
                {ORGANISER_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-md"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-slate-100">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>

      <PreviewNoticeModal
        isOpen={isNoticeOpen}
        title="Organiser Portal Coming in Phase 1"
        description="Club and chapter event publishing, organiser verification, and seat management are not active in Phase 0. This preview showcases the landing experience for VIT Bhopal."
        onClose={() => setIsNoticeOpen(false)}
      />
    </section>
  );
}
