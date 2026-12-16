import type { NavItem } from "./types";

// Anything set to null is unknown: the UI hides it rather than showing a
// placeholder. See CONTENT-TODO.md for what SGSF still needs to confirm.

export const site = {
  name: "SUPERGirls SHINE Foundation",
  shortName: "SGSF",
  tagline: "Exposure + Access = Opportunity!",
  description:
    "Houston nonprofit equipping girls ages 10–17 from underserved communities with STEM, innovation and leadHERship opportunities through mentorship, internships and community.",
  founded: "March 11, 2016",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://supergirlsshine.com",

  email: "Grow@SUPERGirlsSHINE.com",
  boardEmail: "NomGov@SUPERGirlsSHINE.com",
  phone: null as string | null,
  ein: null as string | null,
  mailingAddress: ["2800 E Broadway Ste C PMB 318", "Pearland, TX 77581"],

  /** Zeffy donation form URL. Until it's set, the Donate page shows mail-in giving only. */
  zeffyDonateUrl: (process.env.NEXT_PUBLIC_ZEFFY_DONATE_URL || null) as string | null,

  social: [
    { label: "Instagram", href: "https://www.instagram.com/supergirlsshine/" },
    { label: "Facebook", href: "https://www.facebook.com/SUPERGirlsSHINE/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/supergirlsshine" },
    { label: "YouTube", href: "https://www.youtube.com/@supergirlsshinefoundation399" },
  ],
  hashtags: ["#SUPERGirlsSHINE", "#SUPERGirlsInSTEM", "#SUPERGirlsLEAD"],

  /** Slim bar above the header. Set to null to hide. */
  announcement: {
    text: "Mentors, sponsors and families: we'd love to hear from you.",
    href: "/get-involved",
    cta: "Get involved",
  } as { text: string; href: string; cta: string } | null,
};

/** The one menu: header, mobile menu and footer all read from this. */
export const mainNav: NavItem[] = [
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
];

export const footerGroups: { title: string; links: NavItem[] }[] = [
  {
    title: "For girls & families",
    links: [
      { href: "/programs/mentor-membership", label: "40/40 Mentor Membership" },
      { href: "/get-involved#join", label: "Join a program" },
      { href: "/events", label: "Events" },
    ],
  },
  {
    title: "For professionals",
    links: [
      { href: "/get-involved#mentor", label: "Become a mentor" },
      { href: "/get-involved#volunteer", label: "Volunteer" },
      { href: "/programs/internships", label: "Internships" },
      { href: "/programs/superlady-network", label: "SUPERLady NetWORK" },
    ],
  },
  {
    title: "For partners",
    links: [
      { href: "/get-involved#sponsor", label: "Sponsor SGSF" },
      { href: "/about#partners", label: "Our partners" },
      { href: "/donate", label: "Donate" },
    ],
  },
  {
    title: "About SGSF",
    links: [
      { href: "/about", label: "Who we are" },
      { href: "/about#board", label: "Our board" },
      { href: "/news", label: "News" },
      { href: "/get-involved#contact", label: "Contact" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
];
