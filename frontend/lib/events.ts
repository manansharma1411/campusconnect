import type {
  CampusEvent,
  EventCategory,
  HowItWorksStep,
} from "@/types/event";

/**
 * Illustrative frontend sample data for Phase 0 preview only.
 * Seat counts, dates, and schedules do not reflect live availability or active registration.
 */
export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: "technical",
    name: "Technical",
    description:
      "Developer summits, hackathons, cloud study jams, and competitive coding nights hosted by campus tech chapters.",
    eventCountLabel: "Illustrative · 12+ tracks",
    accentClass: "from-indigo-500/20 to-blue-500/10 text-indigo-300",
    iconName: "Code2",
  },
  {
    id: "workshops",
    name: "Workshops",
    description:
      "Hands-on labs covering Gemini AI, full-stack architecture, UI/UX systems, and open-source tooling.",
    eventCountLabel: "Illustrative · 8+ labs",
    accentClass: "from-violet-500/20 to-indigo-500/10 text-violet-300",
    iconName: "Wrench",
  },
  {
    id: "cultural",
    name: "Cultural",
    description:
      "Music nights, theatre showcases, photography walks, and campus-wide celebrations at the amphitheatre.",
    eventCountLabel: "Illustrative · 6+ showcases",
    accentClass: "from-fuchsia-500/20 to-violet-500/10 text-fuchsia-300",
    iconName: "Sparkles",
  },
  {
    id: "sports",
    name: "Sports",
    description:
      "Inter-hostel tournaments, floodlit athletics, badminton championships, and collegiate esports qualifiers.",
    eventCountLabel: "Illustrative · 5+ leagues",
    accentClass: "from-sky-500/20 to-indigo-500/10 text-sky-300",
    iconName: "Trophy",
  },
  {
    id: "entrepreneurship",
    name: "Entrepreneurship",
    description:
      "Founder fireside chats, startup pitch days, product teardowns, and campus venture incubators.",
    eventCountLabel: "Illustrative · 4+ cohorts",
    accentClass: "from-purple-500/20 to-indigo-500/10 text-purple-300",
    iconName: "Rocket",
  },
];

export const FEATURED_EVENTS: CampusEvent[] = [
  {
    id: "devfest-vit-bhopal",
    title: "DevFest VIT Bhopal",
    subtitle:
      "Annual flagship developer conference featuring keynotes on AI systems, Android, and scalable cloud architecture.",
    category: "technical",
    categoryLabel: "Technical",
    dateLabel: "Sat, 24 Jan · Sample",
    timeLabel: "09:30 AM – 05:00 PM",
    venue: "Main Auditorium, Academic Block 1",
    organiser: "GDG on Campus, VIT Bhopal",
    bannerSrc: "/images/events/devfest-vitb.jpg",
    bannerAlt: "Dark auditorium stage with indigo and violet lighting for DevFest",
    seatsAvailable: 42,
    totalSeats: 300,
    isFeatured: true,
    tags: ["Keynote", "Cloud & AI", "GDG Flagship"],
  },
  {
    id: "gemini-build-lab",
    title: "Applied AI & Next.js Build Lab",
    subtitle:
      "Guided 4-hour engineering workshop building production-grade interfaces with streaming AI workflows.",
    category: "workshops",
    categoryLabel: "Workshops",
    dateLabel: "Wed, 28 Jan · Sample",
    timeLabel: "02:00 PM – 06:00 PM",
    venue: "Innovation Lab 304, AB-2",
    organiser: "GDG Cloud & Web Guild",
    bannerSrc: "/images/events/ai-workshop.jpg",
    bannerAlt: "Abstract glowing indigo glassmorphic workshop render",
    seatsAvailable: 14,
    totalSeats: 80,
    isFeatured: true,
    tags: ["Hands-on", "Next.js", "Bring Laptop"],
  },
  {
    id: "aurora-amphitheatre-night",
    title: "Aurora: Acoustics & Visual Arts",
    subtitle:
      "An evening of live indie bands, projection mapping, and student-curated stage performances under the stars.",
    category: "cultural",
    categoryLabel: "Cultural",
    dateLabel: "Fri, 30 Jan · Sample",
    timeLabel: "06:30 PM – 10:00 PM",
    venue: "Central Open-Air Amphitheatre",
    organiser: "VITB Cultural Council",
    bannerSrc: "/images/events/cultural-aurora.jpg",
    bannerAlt: "Outdoor campus amphitheatre illuminated with violet spotlights",
    seatsAvailable: 118,
    totalSeats: 500,
    isFeatured: true,
    tags: ["Live Music", "Open Air", "All Years"],
  },
  {
    id: "campus-founders-demo-day",
    title: "Campus Founders Pitch & Demo Day",
    subtitle:
      "Early-stage student teams present working prototypes to alumni founders, mentors, and product leaders.",
    category: "entrepreneurship",
    categoryLabel: "Entrepreneurship",
    dateLabel: "Tue, 03 Feb · Sample",
    timeLabel: "03:00 PM – 06:30 PM",
    venue: "Seminar Hall B, LC-1",
    organiser: "E-Cell & GDG Product Circle",
    bannerSrc: "/images/events/founder-pitch.jpg",
    bannerAlt: "Minimalist dark stage with spotlight for startup pitch day",
    seatsAvailable: 29,
    totalSeats: 150,
    isFeatured: true,
    tags: ["Startups", "Pitching", "Networking"],
  },
  {
    id: "buildathon-24h",
    title: "VITB 24-Hour Buildathon",
    subtitle:
      "Overnight sprint solving real campus and civic challenges with mentorship from senior engineers.",
    category: "technical",
    categoryLabel: "Technical",
    dateLabel: "Sat, 07 Feb · Sample",
    timeLabel: "10:00 AM (24 Hours)",
    venue: "Central Library Atrium",
    organiser: "GDG on Campus, VIT Bhopal",
    bannerSrc: "/images/events/hackathon-sprint.jpg",
    bannerAlt: "Developers collaborating at laptops in a dimly lit studio",
    seatsAvailable: 18,
    totalSeats: 160,
    isFeatured: true,
    tags: ["Team of 2–4", "Hackathon", "24h Sprint"],
  },
  {
    id: "floodlit-championship",
    title: "Floodlit Inter-Club Sports Classic",
    subtitle:
      "Evening finals across badminton, futsal, and collegiate esports with live bracket boards.",
    category: "sports",
    categoryLabel: "Sports",
    dateLabel: "Sun, 15 Feb · Sample",
    timeLabel: "05:00 PM – 09:30 PM",
    venue: "VITB Sports Complex",
    organiser: "Athletics & Esports Board",
    bannerSrc: "/images/events/sports-championship.jpg",
    bannerAlt: "Floodlit sports arena at night with indigo rim lighting",
    seatsAvailable: 86,
    totalSeats: 240,
    isFeatured: true,
    tags: ["Finals", "Spectators Welcome", "Campus League"],
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: "01",
    title: "Discover events",
    description:
      "Browse curated technical summits, hands-on workshops, cultural nights, and club meetups across VIT Bhopal in one clean feed.",
    iconName: "Compass",
  },
  {
    stepNumber: "02",
    title: "Register effortlessly",
    description:
      "Check schedule, venue, and seat capacity at a glance—designed for instant one-click student RSVP in upcoming phases.",
    iconName: "TicketCheck",
  },
  {
    stepNumber: "03",
    title: "Experience campus life",
    description:
      "Show up, learn with peers, earn verifiable participation records, and build lasting connections across chapters.",
    iconName: "Users",
  },
];
