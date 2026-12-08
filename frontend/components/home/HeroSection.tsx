"use client";

import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Sparkles, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute top-24 right-0 h-[360px] w-[420px] rounded-full bg-violet-600/12 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">
                <Sparkles className="h-3.5 w-3.5" />
                GDG on Campus · VIT Bhopal
              </Badge>
              <Badge variant="subtle">Phase 0 Frontend Preview</Badge>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Your Campus. Your Events.{" "}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-indigo-200 bg-clip-text text-transparent">
                Your Community.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              One central hub for VIT Bhopal students to discover technical
              summits, hands-on engineering workshops, cultural showcases, and
              club experiences—designed for clarity, speed, and community.
            </p>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button href="#events" variant="primary" size="lg">
                Explore Events
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#organisers" variant="secondary" size="lg">
                Organise an Event
              </Button>
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              <div>
                <p className="font-mono text-lg font-semibold text-slate-100 sm:text-xl">
                  5 Tracks
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Tech, Culture &amp; More
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-slate-100 sm:text-xl">
                  1 Hub
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  All VITB Chapters
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-slate-100 sm:text-xl">
                  Sample UI
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Illustrative Preview
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Editorial visual composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-transparent blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0B1021]/90 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
                <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono uppercase tracking-wider text-indigo-300">
                    Featured Preview
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
                    Illustrative Card
                  </span>
                </div>

                <div className="relative aspect-16/9 w-full overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src="/images/events/devfest-vitb.jpg"
                    alt="DevFest VIT Bhopal stage preview"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1021] via-[#0B1021]/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-md bg-indigo-500/25 px-2 py-0.5 text-[11px] font-medium text-indigo-200 backdrop-blur-md">
                        Technical Flagship
                      </span>
                      <h2 className="mt-1 font-display text-lg font-semibold text-white">
                        DevFest VIT Bhopal
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                      Sat, 24 Jan · Sample Date
                    </span>
                    <span className="font-mono text-emerald-300">
                      42 seats left
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-violet-400" />
                      Main Auditorium, AB-1
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Users className="h-3.5 w-3.5" />
                      300 cap
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
