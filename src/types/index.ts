/**
 * Domain models for Masterminds Africa.
 * Mock data lives in src/data/* and can be swapped for an API later.
 */

export type CompetitionSlug =
  | "debate"
  | "public-speaking"
  | "quiz"
  | "spelling-bee"
  | "poetry"
  | "moot-court";

export interface Competition {
  slug: CompetitionSlug;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  format: string[];
  skills: string[];
}

export type EventStatus = "Registration Open" | "Coming Soon" | "Closed";

export interface MMEvent {
  slug: string;
  title: string;
  month: string;
  day: string;
  year: string;
  city: string;
  country: string;
  competition: CompetitionSlug;
  competitionLabel: string;
  status: EventStatus;
  summary: string;
}

export interface School {
  slug: string;
  name: string;
  city: string;
  country: string;
}

export interface Participant {
  id: string;
  name: string;
  school: string;
  country: string;
}

export interface Team {
  id: string;
  name: string;
  school: string;
}

export interface ResultRow {
  rank: number;
  name: string;
  detail: string;
  points: number;
  competition: string;
}

export interface Leaderboard {
  schools: ResultRow[];
  teams: ResultRow[];
  participants: ResultRow[];
}

export interface NewsArticle {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  readingTime: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation: string;
  type: "student" | "teacher";
}

export interface Partner {
  id: string;
  name: string;
  confirmed: boolean;
}

export interface Country {
  name: string;
  code: string;
  /** Percentage coordinates on the map viewport */
  x: number;
  y: number;
  status: "example" | "confirmed";
}

export interface ImpactStat {
  value: string;
  label: string;
  note?: string;
}

export interface Registration {
  schoolName: string;
  country: string;
  city: string;
  schoolType: string;
  contactPerson: string;
  email: string;
  phone: string;
  competitionInterest: string;
  numberOfStudents: string;
  message: string;
}
