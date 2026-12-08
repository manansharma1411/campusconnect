"use client";

import { Compass, TicketCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { HOW_IT_WORKS_STEPS } from "@/lib/events";

const STEP_ICON_MAP = {
  Compass,
  TicketCheck,
  Users,
} as const;

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Built for effortless participation"
          description="A streamlined experience from discovering what is happening on campus to walking into the auditorium."
          align="center"
        />

        <StaggerGrid className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => {
            const Icon = STEP_ICON_MAP[step.iconName];
            return (
              <StaggerItem key={step.stepNumber}>
                <div className="relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0B1021]/80 p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-slate-500">
                      {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-slate-50">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}
