import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  BRAND,
  competitions as staticCompetitions,
  events as staticEvents,
  leaderboard as staticLeaderboard,
  news as staticNews,
} from "@/data/site";
import type { Competition, Leaderboard, MMEvent, NewsArticle, ResultRow } from "@/types";

export interface SiteSettings {
  id: number;
  brand_name: string;
  statement: string;
  positioning: string;
  founded: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;
  instagram: string;
  facebook: string;
  twitter: string;
  linkedin: string;
  youtube: string;
}

export const fallbackSettings: SiteSettings = {
  id: 1,
  brand_name: BRAND.name,
  statement: BRAND.statement,
  positioning: BRAND.positioning,
  founded: BRAND.founded,
  email: BRAND.email,
  phone: "",
  whatsapp: "",
  address: "",
  city: "",
  country: "",
  instagram: "",
  facebook: "",
  twitter: "",
  linkedin: "",
  youtube: "",
};

export function useSiteSettings() {
  const { data } = useQuery({
    queryKey: ["site_settings"],
    initialData: fallbackSettings,
    queryFn: async (): Promise<SiteSettings> => {
      const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
      if (error || !data) return fallbackSettings;
      return { ...fallbackSettings, ...(data as Partial<SiteSettings>) };
    },
  });
  return data;
}

export function useCompetitions() {
  const { data } = useQuery({
    queryKey: ["competitions"],
    initialData: staticCompetitions,
    queryFn: async (): Promise<Competition[]> => {
      const { data, error } = await supabase
        .from("competitions")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return staticCompetitions;
      return data.map((c) => ({
        slug: c.slug as Competition["slug"],
        name: c.name,
        icon: c.icon,
        tagline: c.tagline,
        description: c.description,
        format: c.format ?? [],
        skills: c.skills ?? [],
      }));
    },
  });
  return data;
}

export function useEvents() {
  const { data } = useQuery({
    queryKey: ["events"],
    initialData: staticEvents,
    queryFn: async (): Promise<MMEvent[]> => {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return staticEvents;
      return data.map((e) => ({
        slug: e.slug,
        title: e.title,
        month: e.month,
        day: e.day,
        year: e.year,
        city: e.city,
        country: e.country,
        competition: e.competition as MMEvent["competition"],
        competitionLabel: e.competition_label,
        status: e.status as MMEvent["status"],
        summary: e.summary,
      }));
    },
  });
  return data;
}

export function useNews() {
  const { data } = useQuery({
    queryKey: ["news"],
    initialData: staticNews,
    queryFn: async (): Promise<NewsArticle[]> => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return staticNews;
      return data.map((n) => ({
        slug: n.slug,
        category: n.category,
        date: n.date_label,
        title: n.title,
        excerpt: n.excerpt,
        readingTime: n.reading_time,
      }));
    },
  });
  return data;
}

export interface GalleryImage {
  id: string;
  image_url: string;
  caption: string;
  alt_text: string;
}

export function useGallery(fallback: GalleryImage[]) {
  const { data } = useQuery({
    queryKey: ["gallery_images"],
    initialData: fallback,
    queryFn: async (): Promise<GalleryImage[]> => {
      const { data, error } = await supabase
        .from("gallery_images")
        .select("id, image_url, caption, alt_text")
        .eq("published", true)
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return fallback;
      return data as GalleryImage[];
    },
  });
  return data;
}

export function useLeaderboard() {
  const { data } = useQuery({
    queryKey: ["results"],
    initialData: staticLeaderboard,
    queryFn: async (): Promise<Leaderboard> => {
      const { data, error } = await supabase
        .from("results")
        .select("*")
        .order("rank", { ascending: true });
      if (error || !data || data.length === 0) return staticLeaderboard;
      const bucket = (key: string): ResultRow[] =>
        data
          .filter((r) => r.category === key)
          .map((r) => ({
            rank: r.rank,
            name: r.name,
            detail: r.detail,
            points: r.points,
            competition: r.competition,
          }));
      return {
        schools: bucket("schools"),
        teams: bucket("teams"),
        participants: bucket("participants"),
      };
    },
  });
  return data;
}
