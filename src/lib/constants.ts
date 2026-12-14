// ─────────────────────────────────────────────
// CVBA Site Constants
// Edit this file to update officers, meeting
// details, and navigation links.
// ─────────────────────────────────────────────

export const SITE_NAME = "Chattahoochee Valley Beekeepers Association";
export const SITE_SHORT_NAME = "CVBA";
export const SITE_TAGLINE = "Keeping Bees. Building Community.";
export const SITE_URL = "https://cvbeeks.org";
// Set to true once real sellers are listed in src/data/members-market.json.
export const SHOW_MARKETPLACE = false;
// Add the number (e.g. "706-000-0000") to show it on the swarm and contact pages.
export const SWARM_PHONE = "";
export const SITE_DESCRIPTION =
  "The Chattahoochee Valley Beekeepers Association serves hobbyist and commercial beekeepers across the Chattahoochee Valley region of Georgia and Alabama.";

// ─── Contact ───────────────────────────────────
export const CONTACT_EMAIL = "cvbasecretary1@gmail.com"; // update as needed
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/cvba", // update or set to "" to hide
  instagram: "", // set to "" to hide
};

// ─── Navigation ────────────────────────────────
export const NAV_LINKS = [
  { label: "Events", href: "/events" },
  { label: "Updates", href: "/updates" },
  { label: "New beekeepers", href: "/new-beekeepers" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  ...(SHOW_MARKETPLACE ? [{ label: "Marketplace", href: "/products" }] : []),
];

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { label: "Join", href: "/join" },
  { label: "Found a swarm?", href: "/swarm" },
  { label: "Support us", href: "/support" },
  { label: "Contact", href: "/contact" },
];

// ─── Officers ──────────────────────────────────
// Add, remove, or edit entries here.
// photo: path relative to /public, e.g. "/officers/jane.jpg"
//        or set to "" to show initials placeholder
export interface Officer {
  name: string;
  title: string;
  email?: string;
  photo?: string;
}

export const OFFICERS: Officer[] = [
  {
    name: "Dr. Kevin Weis",
    title: "President",
    // email: "president@cvba.org",
    photo: "/officers/kevin.png",
  },
  {
    name: "Jose Canedo",
    title: "Vice President",
    // email: "vp@cvba.org",
    photo: "/officers/jose.png",
  },
  {
    name: "Frances",
    title: "",
    // email: "secretary@cvba.org",
    // photo: "",
  },
  {
    name: "Barbara",
    title: "",
    // email: "treasurer@cvba.org",
    // photo: "",
  },
  // {
  //   name: "Sue Davis",
  //   title: "Education Chair",
  //   email: "",
  //   photo: "",
  // },
  // {
  //   name: "Tom Brown",
  //   title: "Newsletter Editor",
  //   email: "",
  //   photo: "",
  // },
];

// ─── Board ─────────────────────────────────────
// Add members as they join, and lower BOARD_OPEN_SEATS to match.
export const BOARD_MEMBERS: Officer[] = [];
export const BOARD_OPEN_SEATS = 3;

// ─── Meetings ──────────────────────────────────
export const MEETING_LOCATIONS = [
  {
    id: "oxbow",
    name: "Oxbow Meadows",
    address: "3535 S Lumpkin Rd, Columbus, GA 31903",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Oxbow+Meadows+Columbus+GA",
  },
  {
    id: "striplin-terrace",
    name: "Striplin Terrace Methodist Church",
    address: "4170 Striplin Terrace, Columbus, GA 31909",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=4170+Striplin+Terrace+Columbus+GA+31909",
  },
];

export const MEETING_INFO = {
  schedule: "Second Monday of each month",
  notes: "Meetings are open to all members. New and prospective beekeepers are always welcome!",
};

// Used when no event file covers a month. location must match a name above,
// or stay "" to show "to be confirmed".
export const MEETING_DEFAULTS = { time: "18:00", location: "" };

export const COUNTIES = {
  Georgia: ["Muscogee", "Harris", "Talbot", "Chattahoochee", "Stewart"],
  Alabama: ["Lee", "Russell"],
};

// ─── Newsletters ───────────────────────────────
// Add newsletter issues here. Place PDF files in /public/newsletters/.
export interface Newsletter {
  title: string;
  date: string; // YYYY-MM-DD (issue date)
  fileUrl: string; // path relative to /public, e.g. "/newsletters/2026-spring.pdf"
}

export const NEWSLETTERS: Newsletter[] = [
  // { title: "Spring 2026 Newsletter", date: "2026-03-01", fileUrl: "/newsletters/2026-spring.pdf" },
];

// ─── Updates listing page ──────────────────────
export const UPDATES_PER_PAGE = 9; // how many posts to show on /updates
