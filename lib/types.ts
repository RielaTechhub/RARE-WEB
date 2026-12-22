/** Content types the team manages in /admin. The editor form is generated from these fields. */
export const topics = [
  "Consent", "Healthy relationships", "Boundaries", "Grooming", "Manipulation", "Sexual violence",
  "Emotional abuse", "Rejection", "Self-worth", "Mental health", "Child protection", "Online safety",
];
export const audiences = ["Everyone", "Young people", "Parents and guardians", "Teachers", "Friends and family", "Community members"];

export type ItemField = {
  name: string; label: string; kind?: "text" | "long" | "date" | "time" | "select" | "check" | "image" | "file";
  options?: string[]; required?: boolean; hint?: string;
};
export type ItemType = { id: string; title: string; one: string; path?: string; fields: ItemField[] };

const format = "Start a line with ## for a heading or - for a list item. Use **bold** and [link text](https://...).";
const summary: ItemField = { name: "summary", label: "Summary", kind: "long", required: true, hint: "One or two sentences." };
const image: ItemField[] = [
  { name: "image", label: "Image", kind: "image" },
  { name: "imageAlt", label: "Describe the image for people who cannot see it" },
];

export const itemTypes: ItemType[] = [
  {
    id: "article", title: "Articles and resources", one: "article", path: "/learn",
    fields: [
      summary,
      { name: "topic", label: "Topic", kind: "select", options: topics, required: true },
      { name: "audience", label: "Written for", kind: "select", options: audiences, required: true },
      { name: "author", label: "Contributor", hint: "Optional. Name an expert contributor here." },
      { name: "body", label: "Article", kind: "long", required: true, hint: format },
      { name: "reflection", label: "Reflection questions", kind: "long", hint: "One per line." },
      { name: "quiz", label: "Quiz", kind: "long", hint: "Start each question with ?, the right answer with *, wrong answers with -, and the explanation with >." },
      { name: "video", label: "YouTube link" },
      { name: "file", label: "Downloadable guide (PDF)", kind: "file" },
      ...image,
    ],
  },
  {
    id: "programme", title: "Programmes", one: "programme", path: "/programmes",
    fields: [
      summary,
      { name: "label", label: "Status shown to visitors", kind: "select", options: ["", "Upcoming", "Open", "Ongoing", "Completed"] },
      { name: "body", label: "Details", kind: "long", required: true, hint: format },
      ...image,
    ],
  },
  {
    id: "event", title: "Events", one: "event", path: "/events",
    fields: [
      summary,
      { name: "date", label: "Date", kind: "date", required: true },
      { name: "time", label: "Start time", kind: "time" },
      { name: "endDate", label: "End date, if longer than a day", kind: "date" },
      { name: "place", label: "Place, or Online", required: true },
      { name: "body", label: "Details and how to take part", kind: "long", hint: format },
      { name: "registration", label: "Take registrations on the website", kind: "check" },
      ...image,
    ],
  },
  {
    id: "update", title: "News and updates", one: "update", path: "/updates",
    fields: [summary, { name: "date", label: "Date", kind: "date", required: true }, { name: "body", label: "Text", kind: "long", required: true, hint: format }, ...image],
  },
  {
    id: "figure", title: "Impact figures", one: "figure",
    fields: [
      { name: "value", label: "Verified figure", required: true, hint: "For example 120" },
      { name: "period", label: "Period covered", required: true, hint: "For example January to June 2027" },
      { name: "source", label: "How it was counted", required: true },
      { name: "verified", label: "This figure has been checked against our records", kind: "check" },
    ],
  },
  {
    id: "report", title: "Impact reports", one: "report",
    fields: [summary, { name: "date", label: "Date", kind: "date", required: true }, { name: "file", label: "Report (PDF)", kind: "file" }],
  },
  {
    id: "story", title: "Stories", one: "story",
    fields: [
      { name: "body", label: "Story", kind: "long", required: true, hint: "Leave out names, places and details that could identify someone." },
      { name: "consent", label: "The person has given informed, recorded consent to publish this", kind: "check" },
      { name: "reviewed", label: "This has passed a safety review", kind: "check" },
    ],
  },
  {
    id: "person", title: "Team and advisers", one: "person",
    fields: [{ name: "role", label: "Role", required: true }, { name: "body", label: "Short biography", kind: "long" }, ...image],
  },
  {
    id: "partner", title: "Partners", one: "partner",
    fields: [{ name: "summary", label: "What you do together", kind: "long" }, { name: "link", label: "Website" }],
  },
];

export const itemType = (id: string) => itemTypes.find((t) => t.id === id);

/** Boxes that must be ticked before an item of this type can go public. */
export const publishChecks: Record<string, string[]> = { story: ["consent", "reviewed"], figure: ["verified"] };

export type Item = { id: string; type: string; slug: string; status: string; sort: number; data: Record<string, string> };
