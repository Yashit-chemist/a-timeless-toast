// All wedding content in one place: change names, dates, venue and wording here.

export const wedding = {
  bride: "Yashi",
  groom: "Yashit",
  tagline: "Two hearts, one journey, forever begins here.",
  dateLabel: "24 January 2027",
  /** Start of the wedding day in India time; the countdown runs to this moment. */
  dateTime: "2027-01-24T00:00:00+05:30",
  venueName: "Shri Vrindavan Resort",
  city: "Rishikesh",
  address: "Shri Vrindavan Resort, Rishikesh, Uttarakhand, India",
  mapQuery: "Shri Vrindavan Resort, Rishikesh",
  brideDescription:
    "Graceful, radiant, and full of dreams, Yashi brings warmth, love, and joy to every moment.",
  groomDescription:
    "Charming, kind, and full of life, Yashit begins this beautiful journey with love in his heart.",
  brideParents: "Mrs. Mamta Tyagi & Mr. Devendra Tyagi",
  groomParents: "Mrs. Kavita Verma & Mr. Ajay Verma",
};

export const coupleNames = `${wedding.bride} & ${wedding.groom}`;
export const venueLabel = `${wedding.venueName}, ${wedding.city}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Couple", href: "#couple" },
  { label: "Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Venue", href: "#venue" },
];

export type EventId = "tilak" | "haldi" | "sangeet" | "wedding" | "reception";

export const weddingEvents: {
  id: EventId;
  name: string;
  date: string;
  time: string;
  venue: string;
  line: string;
}[] = [
  {
    id: "tilak",
    name: "Tilak Ceremony",
    date: "23 January 2027",
    time: "11:00 AM onwards",
    venue: venueLabel,
    line: "A sacred welcome, sealed with blessings, honour, and joy.",
  },
  {
    id: "haldi",
    name: "Haldi",
    date: "23 January 2027",
    time: "2:00 PM onwards",
    venue: venueLabel,
    line: "A golden afternoon filled with blessings, joy, and sunshine.",
  },
  {
    id: "sangeet",
    name: "Ring Ceremony & Sangeet",
    date: "23 January 2027",
    time: "7:00 PM onwards",
    venue: venueLabel,
    line: "Rings, music, dance, and memories that will last forever.",
  },
  {
    id: "wedding",
    name: "Varmala & Phere",
    date: "24 January 2027",
    time: "11:00 AM onwards",
    venue: venueLabel,
    line: "Under the sacred mandap, two souls become one.",
  },
  {
    id: "reception",
    name: "Reception",
    date: "24 January 2027",
    time: "7:00 PM onwards",
    venue: venueLabel,
    line: "An elegant evening of celebration, dinner, dance, and love.",
  },
];

export const storyMoments = [
  { id: "meeting", title: "First Meeting", date: "November 2020", text: "It all began on a Zoom call." },
  {
    id: "date",
    title: "First Date",
    date: "April 2022",
    text: "A moment became a memory, and a memory became forever.",
  },
  {
    id: "families",
    title: "Families Meet",
    date: "June 2026",
    text: "With blessings from both families, their forever begins.",
  },
  {
    id: "roka",
    title: "Roka Ceremony",
    date: "November 2026",
    text: "A promise made, with both families by our side.",
  },
  {
    id: "wedding",
    title: "Wedding Day",
    date: "24 January 2027",
    text: "Under the sacred mandap, surrounded by love, we become one.",
  },
];
