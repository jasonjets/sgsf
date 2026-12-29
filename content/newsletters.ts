import type { Newsletter } from "./types";

const cover = (file: string, alt: string) => ({ src: `/images/newsletters/${file}.jpg`, width: 1200, height: 800, alt });

// Newest first. Covers are the top of each issue's first page; to add an issue,
// share it from Canva with "Anyone with the link can view" and add it here.
export const newsletters: Newsletter[] = [
  {
    slug: "2026-11",
    title: "Dose of SHINE: November 2026",
    date: "2026-11-17",
    summary: "The SHINE Method skill-building session, Texas women’s economic indicators, #WorkforceReady, Houston STEM activities and a cybersecurity Did You Know?",
    cover: cover("dose-of-shine-2026-11", "Cover of the November 2026 Dose of SHINE newsletter: lead with VISION!"),
    canvaUrl: "https://www.canva.com/design/DAHaRfQ1IkA/dHWNkNabSllaeXa2mEyhSA/view",
    pages: 7,
  },
  {
    slug: "2026-10-special-edition",
    title: "Dose of SHINE: Special Edition, October 2026",
    date: "2026-10-07",
    summary: "An alumnae spotlight on Maxine “Max” Cramer, our Mentor & Member Kick-off, IGNITE Possibilities and Houston-area STEM activities.",
    cover: cover("dose-of-shine-2026-10-special-edition", "Cover of the October 2026 Special Edition Dose of SHINE newsletter: lead with VISION!"),
    canvaUrl: "https://www.canva.com/design/DAHT01I66ho/1Zw7Egm6QaVqU1_nksCfMg/view",
    pages: 9,
  },
];

export const getNewsletter = (slug: string) => newsletters.find((n) => n.slug === slug);
