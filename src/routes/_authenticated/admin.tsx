import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  CalendarDays,
  Images,
  Inbox as InboxIcon,
  LogOut,
  Mail,
  Newspaper,
  Settings,
  Trophy,
  Users,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuthSession } from "@/hooks/useAuthSession";
import { CollectionManager, type FieldDef } from "@/components/admin/CollectionManager";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { Inbox } from "@/components/admin/Inbox";
import { AdminUsers } from "@/components/admin/AdminUsers";
import { Brandmark } from "@/components/Brandmark";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Content Portal | Masterminds Africa" },
      {
        name: "description",
        content:
          "Manage Masterminds Africa competitions, events, news, gallery, results and site contact details.",
      },
      { property: "og:title", content: "Content Portal | Masterminds Africa" },
      { property: "og:description", content: "Internal content management portal." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const competitionFields: FieldDef[] = [
  { key: "name", label: "Name" },
  { key: "slug", label: "Slug" },
  { key: "icon", label: "Lucide icon name", placeholder: "MessageSquare" },
  { key: "tagline", label: "Tagline", full: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "format", label: "Format steps", type: "list", full: true },
  { key: "skills", label: "Skills", type: "list", full: true },
  { key: "sort_order", label: "Sort order", type: "number" },
  { key: "published", label: "Status", type: "boolean" },
];

const eventFields: FieldDef[] = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug" },
  { key: "day", label: "Day" },
  { key: "month", label: "Month" },
  { key: "year", label: "Year" },
  { key: "city", label: "City" },
  { key: "country", label: "Country" },
  { key: "competition", label: "Competition slug" },
  { key: "competition_label", label: "Competition label" },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Registration Open", "Coming Soon", "Closed"],
  },
  { key: "summary", label: "Summary", type: "textarea" },
  { key: "sort_order", label: "Sort order", type: "number" },
  { key: "published", label: "Status", type: "boolean" },
];

const newsFields: FieldDef[] = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug" },
  { key: "category", label: "Category" },
  { key: "date_label", label: "Date label", placeholder: "March 2026" },
  { key: "reading_time", label: "Reading time", placeholder: "4 min read" },
  { key: "excerpt", label: "Excerpt", type: "textarea" },
  { key: "body", label: "Body", type: "textarea" },
  { key: "cover_url", label: "Cover image", type: "image" },
  { key: "sort_order", label: "Sort order", type: "number" },
  { key: "published", label: "Status", type: "boolean" },
];

const galleryFields: FieldDef[] = [
  { key: "image_url", label: "Image", type: "image" },
  { key: "caption", label: "Caption" },
  { key: "alt_text", label: "Alt text" },
  { key: "sort_order", label: "Sort order", type: "number" },
  { key: "published", label: "Status", type: "boolean" },
];

const resultFields: FieldDef[] = [
  { key: "name", label: "Name" },
  { key: "detail", label: "Detail", placeholder: "School / city" },
  { key: "competition", label: "Competition" },
  {
    key: "category",
    label: "Board",
    type: "select",
    options: ["schools", "teams", "participants"],
  },
  { key: "rank", label: "Rank", type: "number" },
  { key: "points", label: "Points", type: "number" },
];

const tabs = [
  { id: "settings", label: "Site details", icon: Settings },
  { id: "competitions", label: "Competitions", icon: Trophy },
  { id: "events", label: "Events", icon: CalendarDays },
  { id: "news", label: "News", icon: Newspaper },
  { id: "gallery", label: "Gallery", icon: Images },
  { id: "results", label: "Results", icon: Users },
  { id: "registrations", label: "Registrations", icon: InboxIcon },
  { id: "messages", label: "Messages", icon: Mail },
  { id: "admins", label: "Administrators", icon: ShieldCheck },
] as const;

type TabId = (typeof tabs)[number]["id"];

function AdminPage() {
  const [tab, setTab] = useState<TabId>("settings");
  const { session, isAdmin, loading } = useAuthSession();
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  if (loading) {
    return <div className="grid min-h-[60vh] place-items-center text-sm text-muted-foreground">Loading…</div>;
  }

  if (!isAdmin) {
    return (
      <div className="grid min-h-[70vh] place-items-center bg-surface px-5">
        <div className="max-w-md rounded-3xl border border-border bg-white p-8 text-center shadow-soft">
          <Brandmark className="mx-auto size-12" />
          <h1 className="mt-6 text-2xl font-extrabold text-navy">Awaiting approval</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            You are signed in as {session?.user.email}, but this account has not been granted admin
            access yet. Ask an existing administrator to approve you.
          </p>
          <button
            onClick={signOut}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-bold text-navy"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface">
      <div className="container-wide py-14 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Content portal</p>
            <h1 className="mt-3 text-4xl font-extrabold text-navy">Manage the website</h1>
          </div>
          <button
            onClick={signOut}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-bold text-navy hover:bg-secondary"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
          <nav className="flex flex-wrap gap-2 lg:flex-col">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors",
                  tab === t.id
                    ? "bg-navy text-white"
                    : "bg-white text-navy hover:bg-secondary",
                )}
              >
                <t.icon className="size-4" />
                {t.label}
              </button>
            ))}
          </nav>

          <div className="min-w-0">
            {tab === "settings" ? <SettingsForm /> : null}
            {tab === "competitions" ? (
              <CollectionManager
                table="competitions"
                title="Competitions"
                description="The six disciplines shown across the site."
                fields={competitionFields}
                primaryKey="name"
                secondaryKey="tagline"
                defaults={{ published: true, sort_order: 0, format: [], skills: [] }}
              />
            ) : null}
            {tab === "events" ? (
              <CollectionManager
                table="events"
                title="Events"
                description="Calendar entries and their registration status."
                fields={eventFields}
                primaryKey="title"
                secondaryKey="city"
                defaults={{ published: true, sort_order: 0, status: "Coming Soon" }}
              />
            ) : null}
            {tab === "news" ? (
              <CollectionManager
                table="news"
                title="News"
                description="Stories from the Masterminds community."
                fields={newsFields}
                primaryKey="title"
                secondaryKey="category"
                defaults={{ published: true, sort_order: 0 }}
              />
            ) : null}
            {tab === "gallery" ? (
              <CollectionManager
                table="gallery_images"
                title="Gallery"
                description="Photos of learners in action on the home page."
                fields={galleryFields}
                primaryKey="caption"
                secondaryKey="alt_text"
                defaults={{ published: true, sort_order: 0 }}
              />
            ) : null}
            {tab === "results" ? (
              <CollectionManager
                table="results"
                title="Results"
                description="Leaderboards for schools, teams and individual participants."
                fields={resultFields}
                primaryKey="name"
                secondaryKey="detail"
                orderBy="rank"
                defaults={{ category: "schools", rank: 1, points: 0 }}
              />
            ) : null}
            {tab === "registrations" ? (
              <Inbox
                table="registrations"
                title="Registrations"
                description="Schools that applied to take part."
                titleKey="school_name"
                metaKeys={["contact_person", "email", "phone", "city", "country", "competition_interest"]}
              />
            ) : null}
            {tab === "messages" ? (
              <Inbox
                table="contact_messages"
                title="Messages"
                description="Enquiries from the contact form."
                titleKey="name"
                metaKeys={["email", "subject"]}
              />
            ) : null}
            {tab === "admins" ? <AdminUsers currentEmail={session?.user.email} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
