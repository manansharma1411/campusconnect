export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAVBAR_LINKS: NavLinkItem[] = [
  { label: "Explore Events", href: "#events" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#how-it-works" },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Explore Events", href: "#events" },
      { label: "Categories", href: "#categories" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "For Organisers", href: "#organisers" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "GDG on Campus VITB", href: "#top" },
      { label: "Technical Chapters", href: "#categories" },
      { label: "Speaker & Mentor Guide", href: "#organisers" },
      { label: "Campus Code of Conduct", href: "#footer" },
    ],
  },
] as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com", handle: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", handle: "linkedin" },
  { label: "X (Twitter)", href: "https://x.com", handle: "twitter" },
  { label: "Instagram", href: "https://instagram.com", handle: "instagram" },
] as const;
