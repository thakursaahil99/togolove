export type MatchStatus = "awaiting" | "confirmed";

export type Match = {
  id: string;
  name: string;
  age: number;
  city: string;
  country: string;
  profession: string;
  lookingFor: "marriage" | "serious_relationship";
  note: string;
  status: MatchStatus;
  respondBy?: string;
  phone?: string;
  tiktok?: string;
};

export const MATCHES: Match[] = [
  {
    id: "31",
    name: "Ama",
    age: 29,
    city: "Lomé",
    country: "TG",
    profession: "Teacher",
    lookingFor: "marriage",
    note: "Vous partagez les mêmes valeurs et le même projet de vie.",
    status: "awaiting",
    respondBy: "2026-12-12",
  },
  {
    id: "32",
    name: "Kossi",
    age: 31,
    city: "Paris",
    country: "FR",
    profession: "Engineer",
    lookingFor: "serious_relationship",
    note: "Deux profils sérieux, avec des objectifs proches.",
    status: "confirmed",
    phone: "+22890000000",
    tiktok: "demo_user",
  },
];

export const STATUSES = [
  "draft",
  "pending",
  "approved",
  "payment_pending",
  "active",
  "rejected",
  "suspended",
] as const;
export type AppStatus = (typeof STATUSES)[number];

export const DEMO_SUBMITTED = "2026-11-30";
export const DEMO_REVIEWED = "2026-11-30";
