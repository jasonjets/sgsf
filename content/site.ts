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
  ein: "47-5124307" as string | null,
  mailingAddress: ["2800 E Broadway Ste C PMB 318", "Pearland, TX 77581"],

  /** Zeffy donation form (Founders Legacy Fund). Embedded on /donate. */
  zeffyDonateUrl: (process.env.NEXT_PUBLIC_ZEFFY_DONATE_URL ||
    "https://www.zeffy.com/en-US/donation-form/sgsfs-founders-legacy-fund-impacting-the-world-together") as string | null,

  /** "Connect with us": the owner's Microsoft Form, until the site's own
   *  forms are connected to the database. */
  connectUrl:
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=q3A7nQ_4wkC-9bVZAvLEIYFQytoNhz9FkVeIK_xvZeBUMEpCVTAzUVJaMFdRUlJFTDIyQ1RWNkFIRy4u",

  social: [
    { label: "Instagram", href: "https://www.instagram.com/supergirlsshine/" },
    { label: "Facebook", href: "https://www.facebook.com/SUPERGirlsSHINE/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/supergirlsshine" },
    { label: "YouTube", href: "https://www.youtube.com/@supergirlsshinefoundation399" },
  ],
  hashtags: ["#SUPERGirlsSHINE", "#SUPERGirlsInSTEM", "#SUPERGirlsLEAD"],

  /** Slim bar above the header. Set to null to hide. */
  announcement: {
    text: "Community IMPACT Activation Days are open to the public.",
    href: "/events",
    cta: "See events",
  } as { text: string; href: string; cta: string } | null,
};

/** The one menu: header, mobile menu and footer all read from this.
 *  Giving and Connect with us are buttons in the header (see site-header.tsx). */
export const mainNav: NavItem[] = [
  {
    href: "/about",
    label: "Who We Are",
    children: [
      { href: "/about#mission", label: "Mission" },
      { href: "/about#vision", label: "Vision" },
      { href: "/about#values", label: "Core Values" },
      { href: "/about#herstory", label: "Our HERstory" },
      { href: "/about#team", label: "Team" },
    ],
  },
  {
    href: "/programs",
    label: "Programs",
    children: [
      { href: "/programs/mentor-membership", label: "#SUPERGirls in STEM Mentorship Program" },
      { href: "/programs/internships", label: "Project-Based Internships" },
      { href: "/programs/global-pen-pal", label: "Global Pen Pal Program" },
      { href: "/programs", label: "All programs" },
    ],
  },
  { href: "/events", label: "Events", children: [{ href: "/events#calendar", label: "Calendar" }] },
  {
    href: "/impact",
    label: "IMPACT",
    children: [
      { href: "/impact#report", label: "IMPACT Report" },
      { href: "/impact#newsletters", label: "Newsletters" },
    ],
  },
];

export const footerGroups: { title: string; links: NavItem[] }[] = [
  {
    title: "Who we are",
    links: [
      { href: "/about#mission", label: "Mission & vision" },
      { href: "/about#values", label: "Core values" },
      { href: "/about#herstory", label: "Our HERstory" },
      { href: "/about#team", label: "Team" },
      { href: "/about#partners", label: "Partners" },
    ],
  },
  {
    title: "Programs",
    links: [
      { href: "/programs/mentor-membership", label: "#SUPERGirls in STEM Mentorship" },
      { href: "/programs/internships", label: "Project-Based Internships" },
      { href: "/programs/global-pen-pal", label: "Global Pen Pal Program" },
      { href: "/programs", label: "All programs" },
    ],
  },
  {
    title: "Events & IMPACT",
    links: [
      { href: "/events#calendar", label: "Calendar" },
      { href: "/events#gallery", label: "Photo galleries" },
      { href: "/impact#report", label: "IMPACT Report" },
      { href: "/impact#newsletters", label: "Newsletters" },
      { href: "/news", label: "News" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { href: "/donate", label: "Giving" },
      { href: site.connectUrl, label: "Connect with us", external: true },
      { href: "/get-involved#mentor", label: "Become a mentor" },
      { href: "/get-involved#volunteer", label: "Volunteer" },
      { href: "/get-involved#sponsor", label: "Sponsor SGSF" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
];
