import type {
  Competition,
  Country,
  ImpactStat,
  Leaderboard,
  MMEvent,
  NewsArticle,
  Partner,
  Testimonial,
} from "@/types";

export const BRAND = {
  name: "Masterminds Africa",
  statement: "Where Great Minds Meet.",
  positioning: "Think. Compete. Lead.",
  founded: "2024",
  email: "hello@mastermindsafrica.org",
};

export const competitions: Competition[] = [
  {
    slug: "debate",
    name: "Debate",
    icon: "MessagesSquare",
    tagline: "Argue with evidence, listen with intent.",
    description:
      "Challenge ideas, construct powerful arguments and learn to engage with different perspectives.",
    format: ["Team rounds", "Motions released in advance", "Adjudicated panels"],
    skills: ["Critical thinking", "Research", "Rebuttal", "Teamwork"],
  },
  {
    slug: "public-speaking",
    name: "Public Speaking",
    icon: "Mic",
    tagline: "Presence is a skill. Practice it here.",
    description:
      "Develop confidence, presence and the ability to communicate ideas with impact.",
    format: ["Prepared speech", "Impromptu round", "Audience Q&A"],
    skills: ["Delivery", "Structure", "Confidence", "Persuasion"],
  },
  {
    slug: "quiz",
    name: "Quiz",
    icon: "Brain",
    tagline: "Knowledge under pressure.",
    description:
      "Knowledge, speed and critical thinking come together in the ultimate intellectual challenge.",
    format: ["Written qualifier", "Buzzer rounds", "Championship final"],
    skills: ["Recall", "Speed", "General knowledge", "Composure"],
  },
  {
    slug: "spelling-bee",
    name: "Spelling Bee",
    icon: "BookOpen",
    tagline: "Precision, letter by letter.",
    description: "Master vocabulary, precision and confidence under pressure.",
    format: ["Word list stages", "Oral rounds", "Sudden death"],
    skills: ["Vocabulary", "Etymology", "Focus", "Nerve"],
  },
  {
    slug: "poetry",
    name: "Poetry",
    icon: "PenLine",
    tagline: "Language as performance.",
    description: "Give ideas a voice through creativity, language and expression.",
    format: ["Original composition", "Spoken word performance", "Themed finals"],
    skills: ["Creativity", "Voice", "Interpretation", "Stagecraft"],
  },
  {
    slug: "moot-court",
    name: "Moot Court",
    icon: "Scale",
    tagline: "Advocacy, structured and sharp.",
    description: "Develop legal reasoning, advocacy and structured argument.",
    format: ["Case brief", "Oral submissions", "Bench questioning"],
    skills: ["Legal reasoning", "Advocacy", "Analysis", "Poise"],
  },
];

/** PLACEHOLDER events — replace with confirmed calendar entries. */
export const events: MMEvent[] = [
  {
    slug: "masterminds-quiz-harare",
    title: "Masterminds Quiz",
    month: "AUG",
    day: "24",
    year: "2026",
    city: "Harare",
    country: "Zimbabwe",
    competition: "quiz",
    competitionLabel: "Quiz",
    status: "Registration Open",
    summary: "An open qualifying round for schools entering the quiz pathway.",
  },
  {
    slug: "debate-open-round",
    title: "Debate Open Round",
    month: "SEP",
    day: "12",
    year: "2026",
    city: "Bulawayo",
    country: "Zimbabwe",
    competition: "debate",
    competitionLabel: "Debate",
    status: "Registration Open",
    summary: "Team debate rounds with adjudicator feedback for every speaker.",
  },
  {
    slug: "speak-up-showcase",
    title: "Speak Up Showcase",
    month: "OCT",
    day: "03",
    year: "2026",
    city: "Gaborone",
    country: "Botswana",
    competition: "public-speaking",
    competitionLabel: "Speaking",
    status: "Coming Soon",
    summary: "Prepared and impromptu speaking on a single competitive stage.",
  },
  {
    slug: "spelling-bee-qualifier",
    title: "Spelling Bee Qualifier",
    month: "OCT",
    day: "18",
    year: "2026",
    city: "Lusaka",
    country: "Zambia",
    competition: "spelling-bee",
    competitionLabel: "Spelling",
    status: "Coming Soon",
    summary: "Staged word lists leading into the regional oral rounds.",
  },
  {
    slug: "poetry-night",
    title: "Poetry & Spoken Word",
    month: "NOV",
    day: "07",
    year: "2026",
    city: "Harare",
    country: "Zimbabwe",
    competition: "poetry",
    competitionLabel: "Poetry",
    status: "Coming Soon",
    summary: "Original composition and performance judged on voice and craft.",
  },
  {
    slug: "moot-court-invitational",
    title: "Moot Court Invitational",
    month: "NOV",
    day: "21",
    year: "2026",
    city: "Johannesburg",
    country: "South Africa",
    competition: "moot-court",
    competitionLabel: "Moot Court",
    status: "Coming Soon",
    summary: "A released case brief, oral submissions and questions from the bench.",
  },
];

/** PLACEHOLDER rankings — sample structure only, not real results. */
export const leaderboard: Leaderboard = {
  schools: [
    { rank: 1, name: "School Name", detail: "Harare, Zimbabwe", points: 940, competition: "Quiz" },
    { rank: 2, name: "School Name", detail: "Bulawayo, Zimbabwe", points: 875, competition: "Debate" },
    { rank: 3, name: "School Name", detail: "Gaborone, Botswana", points: 820, competition: "Speaking" },
    { rank: 4, name: "School Name", detail: "Lusaka, Zambia", points: 790, competition: "Quiz" },
    { rank: 5, name: "School Name", detail: "Windhoek, Namibia", points: 750, competition: "Spelling" },
  ],
  teams: [
    { rank: 1, name: "Team Name", detail: "School Name", points: 610, competition: "Debate" },
    { rank: 2, name: "Team Name", detail: "School Name", points: 585, competition: "Debate" },
    { rank: 3, name: "Team Name", detail: "School Name", points: 540, competition: "Moot Court" },
    { rank: 4, name: "Team Name", detail: "School Name", points: 512, competition: "Quiz" },
    { rank: 5, name: "Team Name", detail: "School Name", points: 498, competition: "Quiz" },
  ],
  participants: [
    { rank: 1, name: "Participant Name", detail: "School Name", points: 430, competition: "Speaking" },
    { rank: 2, name: "Participant Name", detail: "School Name", points: 412, competition: "Poetry" },
    { rank: 3, name: "Participant Name", detail: "School Name", points: 396, competition: "Quiz" },
    { rank: 4, name: "Participant Name", detail: "School Name", points: 370, competition: "Spelling" },
    { rank: 5, name: "Participant Name", detail: "School Name", points: 355, competition: "Debate" },
  ],
};

export const news: NewsArticle[] = [
  {
    slug: "the-journey-to-the-stage",
    category: "Feature",
    date: "Coming soon",
    title: "The Journey to the Stage",
    excerpt: "Behind the preparation, pressure and performance.",
    readingTime: "4 min read",
  },
  {
    slug: "meet-the-champions",
    category: "Community",
    date: "Coming soon",
    title: "Meet the Champions",
    excerpt: "Celebrating the students who challenged themselves.",
    readingTime: "3 min read",
  },
  {
    slug: "inside-masterminds",
    category: "Inside",
    date: "Coming soon",
    title: "Inside Masterminds",
    excerpt: "Stories from the people building the movement.",
    readingTime: "5 min read",
  },
];

/** PLACEHOLDER testimonials — replace with real, attributed quotes. */
export const testimonials: Testimonial[] = [
  {
    quote: "The competition pushed me to believe that my ideas mattered.",
    name: "Student Name",
    role: "Student",
    organisation: "School Name",
    type: "student",
  },
  {
    quote:
      "I walked in nervous and walked out knowing how to hold a room. That changed how I study.",
    name: "Student Name",
    role: "Student",
    organisation: "School Name",
    type: "student",
  },
  {
    quote:
      "Masterminds creates opportunities for students to develop skills that extend beyond the classroom.",
    name: "Teacher Name",
    role: "Teacher / Patron",
    organisation: "School Name",
    type: "teacher",
  },
];

/** PLACEHOLDER partners — no partner organisations are claimed yet. */
export const partners: Partner[] = Array.from({ length: 6 }, (_, i) => ({
  id: `partner-${i + 1}`,
  name: "Partner Slot",
  confirmed: false,
}));

/**
 * Example countries only. Status stays "example" until participation is confirmed.
 * Coordinates are percentages of the map viewport.
 */
export const countries: Country[] = [
  { name: "Zimbabwe", code: "ZW", x: 62, y: 71, status: "example" },
  { name: "Botswana", code: "BW", x: 55, y: 78, status: "example" },
  { name: "South Africa", code: "ZA", x: 56, y: 89, status: "example" },
  { name: "Zambia", code: "ZM", x: 58, y: 65, status: "example" },
  { name: "Namibia", code: "NA", x: 46, y: 79, status: "example" },
  { name: "Malawi", code: "MW", x: 67, y: 65, status: "example" },
  { name: "Kenya", code: "KE", x: 73, y: 48, status: "example" },
  { name: "Ghana", code: "GH", x: 25, y: 42, status: "example" },
  { name: "Nigeria", code: "NG", x: 34, y: 42, status: "example" },
  { name: "Tanzania", code: "TZ", x: 69, y: 56, status: "example" },
  { name: "Uganda", code: "UG", x: 67, y: 47, status: "example" },
];

/** Editable impact figures. Use qualitative words until real numbers exist. */
export const impact: ImpactStat[] = [
  { value: "2024", label: "Founded", note: "The beginning" },
  { value: "Growing", label: "Schools", note: "Figures published once verified" },
  { value: "Building", label: "Participants", note: "Figures published once verified" },
  { value: "6", label: "Competition formats", note: "Live pathways" },
  { value: "Connecting", label: "Countries", note: "Expansion in progress" },
];

export const howItWorks = [
  { step: "01", title: "Register", body: "Schools and participants join the Masterminds community." },
  { step: "02", title: "Prepare", body: "Students develop their knowledge, communication and skills." },
  { step: "03", title: "Compete", body: "Participants enter qualifying competitions." },
  { step: "04", title: "Advance", body: "Top performers progress to higher stages." },
  {
    step: "05",
    title: "Lead",
    body: "Participants take their confidence and experience beyond the competition.",
  },
];
