export const EVENT = {
  tagline: ["TOGETHER...", "YESTERDAY, TODAY", "AND ALWAYS"],
  titleScript: ["First", "Anniversary"],
  titleSerif: "Celebration",
  coverInvite: ["You are cordially invited", "to our special celebration!"],
  inviteIntro: ["Two hearts, one beautiful journey...", "and a year of endless love!"],
  inviteBody: [
    "One year of love, laughter",
    "and togetherness...",
    "Let's celebrate this beautiful",
    "journey together!",
  ],
  date: { label: "Date", value: "20 Nov 2027", sub: "(Saturday)" },
  time: { label: "Time", value: "7:00 PM", sub: "Onwards" },
  venue: { label: "Venue", value: "Our Special Place", sub: "(Will be shared soon)" },
  journey: [
    { line1: "A Year", line2: "of Beautiful Memories" },
    { line1: "A Lifetime", line2: "of Dreams Together" },
    { line1: "And a Forever", line2: "to Look Forward To..." },
  ],
  rsvpBy: "15 Nov 2027",
  rsvpIntro: ["Your presence will make", "our celebration even more special!"],
  rsvpOutro: ["Looking forward to celebrating", "this special milestone with you!"],
} as const;

export const PAGES = [
  { id: "cover", label: "Welcome" },
  { id: "invitation", label: "Invitation" },
  { id: "journey", label: "Our Journey" },
  { id: "rsvp", label: "RSVP" },
] as const;

export const PAGE_IDS = PAGES.map((p) => p.id);
