export type EventCategoryId =
  | "technical"
  | "cultural"
  | "sports"
  | "workshops"
  | "entrepreneurship";

export interface EventCategory {
  id: EventCategoryId;
  name: string;
  description: string;
  eventCountLabel: string;
  accentClass: string;
  iconName: "Code2" | "Sparkles" | "Trophy" | "Wrench" | "Rocket";
}

export interface CampusEvent {
  id: string;
  title: string;
  subtitle: string;
  category: EventCategoryId;
  categoryLabel: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  organiser: string;
  bannerSrc: string;
  bannerAlt: string;
  seatsAvailable: number;
  totalSeats: number;
  isFeatured?: boolean;
  tags: string[];
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
  iconName: "Compass" | "TicketCheck" | "Users";
}
