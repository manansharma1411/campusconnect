"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PreviewNoticeModal } from "@/components/ui/PreviewNoticeModal";
import { NAVBAR_LINKS } from "@/lib/navigation";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [noticeModal, setNoticeModal] = useState<{
    open: boolean;
    title: string;
    description: string;
  }>({
    open: false,
    title: "",
    description: "",
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openNotice = (title: string, description: string) => {
    setIsMobileMenuOpen(false);
    setNoticeModal({ open: true, title, description });
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled
            ? "border-b border-white/[0.08] bg-[#060913]/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-18">
          <Link
            href="#top"
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-[0_0_20px_-4px_rgba(99,102,241,0.7)] transition-transform duration-200 group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5 text-white"
              >
                <path
                  d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="2.75" fill="currentColor" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-base font-semibold tracking-tight text-slate-50 leading-none">
                CampusConnect
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-wider text-indigo-300/80 uppercase">
                GDG · VIT Bhopal
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAVBAR_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                openNotice(
                  "Student Sign In",
                  "Authentication and university account sign-in are planned for Phase 1. This Phase 0 release demonstrates the CampusConnect landing experience."
                )
              }
            >
              Sign In
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() =>
                openNotice(
                  "Get Started with CampusConnect",
                  "Student onboarding and live event registration are not active in Phase 0. You can explore the illustrative event catalog and platform workflow below."
                )
              }
            >
              Get Started
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </Container>

        {isMobileMenuOpen ? (
          <div
            id="mobile-navigation"
            className="border-b border-white/[0.08] bg-[#080C1A]/95 backdrop-blur-xl md:hidden"
          >
            <Container className="flex flex-col gap-2 py-4">
              {NAVBAR_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    openNotice(
                      "Student Sign In",
                      "Authentication and university account sign-in are planned for Phase 1. This Phase 0 release demonstrates the CampusConnect landing experience."
                    )
                  }
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    openNotice(
                      "Get Started with CampusConnect",
                      "Student onboarding and live event registration are not active in Phase 0. You can explore the illustrative event catalog and platform workflow below."
                    )
                  }
                >
                  Get Started
                </Button>
              </div>
            </Container>
          </div>
        ) : null}
      </header>

      <PreviewNoticeModal
        isOpen={noticeModal.open}
        title={noticeModal.title}
        description={noticeModal.description}
        onClose={() => setNoticeModal((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
