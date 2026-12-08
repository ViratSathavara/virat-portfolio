export const statuses = [
  { id: "new", label: "New", color: "#F97316" },
  { id: "contacted", label: "Contacted", color: "#2563EB" },
  { id: "discussion", label: "In discussion", color: "#6B2FD6" },
  { id: "won", label: "Won", color: "#0B7A58" },
  { id: "lost", label: "Closed", color: "#6B7280" },
] as const;

export const intentLabels = { job: "Job opportunity", project: "Project", other: "Other" } as const;

export type Status = (typeof statuses)[number]["id"];
export type Intent = keyof typeof intentLabels;

export type Lead = {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  intent: Intent;
  company: string;
  role: string;
  service: string;
  budget: string;
  message: string;
  status: Status;
  notes: string;
  /** YYYY-MM-DD or empty */
  followUp: string;
  /** whether the notification email went out */
  emailed: boolean;
};

export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
export const isDue = (lead: Lead) => Boolean(lead.followUp) && lead.followUp <= today() && lead.status !== "won" && lead.status !== "lost";
export const when = (iso: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));
