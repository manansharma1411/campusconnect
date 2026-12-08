"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedEventsSection } from "@/components/home/FeaturedEventsSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { OrganiserSection } from "@/components/home/OrganiserSection";
import type { EventCategoryId } from "@/types/event";

export function LandingPageContent() {
  const [activeCategory, setActiveCategory] = useState<EventCategoryId | "all">(
    "all"
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedEventsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <CategoriesSection onSelectCategory={setActiveCategory} />
        <HowItWorksSection />
        <OrganiserSection />
      </main>
      <Footer />
    </div>
  );
}
