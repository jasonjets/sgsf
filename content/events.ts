import { galleryImages, newsImages, photos } from "./images";
import type { GalleryAlbum, NewsPost, SgsfEvent } from "./types";

// The 2027 calendar was supplied by SGSF in December 2026. Venues marked "to be
// announced" and Zeffy registration links are still to come (see CONTENT-TODO.md).
// The "Skylines Picnic" (New York) listing on the old Wix site looked like
// leftover template content and was not carried over.

const TBD = "Location to be announced";
const VIRTUAL = "Virtual";
const PRIVATE = "Private location";
/** One Microsoft Form for every leadHERship Series evening. */
const LEADHERSHIP_SERIES_REGISTER = "https://forms.cloud.microsoft/r/yF8T3u1Mk9";

export const events: SgsfEvent[] = [
  {
    slug: "citywide-leadhership-retreat-2027",
    name: "Citywide leadHERship Retreat (Invitation Only)",
    date: "2027-01-23",
    time: "9:00 a.m. – 3:00 p.m.",
    location: "Third Ward Multi-Service Center, 3611 Ennis St, Houston, TX 77004",
    summary: "A full day of leadHERship skill-building with SUPERGirls from across the city and surrounding areas.",
    note: "Pre-registration required to attend.",
  },
  {
    slug: "leadhership-series-january-2027",
    name: "leadHERship Series",
    date: "2027-01-26",
    time: "6:30 – 8:15 p.m.",
    location: "The Ion, 4201 Main St, Houston, TX 77002",
    summary: "An evening in SGSF’s leadHERship Series, where rising leadHERs learn from industry leaders.",
    note: "Open to the Public.",
    registerUrl: LEADHERSHIP_SERIES_REGISTER,
  },
  {
    slug: "board-retreat-2027",
    kind: "board",
    name: "Board Retreat",
    date: "2027-01-30",
    time: "9:00 a.m. – 5:00 p.m.",
    location: "In person",
    summary: "The annual retreat of the SGSF Board of Directors.",
  },
  {
    slug: "skill-building-access-2027",
    name: "Skill Building Session: ACCESS (Members Only)",
    date: "2027-02-13",
    time: "9:00 – 11:30 a.m.",
    location: PRIVATE,
    summary: "Membership has its perks: a skill-building session just for SUPERGirl members.",
  },
  {
    slug: "board-meeting-march-2027",
    kind: "board",
    name: "Board Meeting",
    date: "2027-03-08",
    time: "6:30 – 8:30 p.m.",
    location: VIRTUAL,
    summary: "A regular meeting of the SGSF Board of Directors.",
  },
  {
    slug: "family-stem-economic-summit-2027",
    name: "Family STEM & Economic Summit",
    date: "2027-04-10",
    time: "9:00 a.m. – 2:00 p.m.",
    location: "BakerRipley Pasadena Campus, 720 Fairmont Pkwy, Pasadena, TX 77504",
    summary: "A day of STEM and economics for SUPERGirls and their families.",
  },
  {
    slug: "skill-building-challenge-2027",
    name: "Skill Building Session: CHALLENGE (Members Only)",
    date: "2027-04-24",
    time: "9:00 a.m. – 1:00 p.m.",
    location: PRIVATE,
    summary: "Membership has its perks: a skill-building session just for SUPERGirl members.",
  },
  {
    slug: "leadhership-series-april-2027",
    name: "leadHERship Series",
    date: "2027-04-27",
    time: "6:30 – 8:15 p.m.",
    location: "Houston Methodist",
    summary: "An evening in SGSF’s leadHERship Series, where rising leadHERs learn from industry leaders.",
    note: "Open to the Public.",
    registerUrl: LEADHERSHIP_SERIES_REGISTER,
  },
  {
    slug: "end-of-year-wrap-up-2027",
    name: "End of the Year Wrap-Up: Donor Celebration & Student Accomplishments",
    date: "2027-05-11",
    time: "6:00 – 8:00 p.m.",
    location: "Ion Houston, 4201 Main Street, Houston, TX 77002",
    summary: "A celebration of SGSF donors and of everything SUPERGirls accomplished this program year.",
  },
  {
    slug: "board-meeting-june-2027",
    kind: "board",
    name: "Board Meeting",
    date: "2027-06-24",
    time: "6:30 – 8:30 p.m.",
    location: VIRTUAL,
    summary: "A regular meeting of the SGSF Board of Directors.",
  },
  {
    slug: "leadhership-series-june-2027",
    name: "leadHERship Series",
    date: "2027-06-29",
    time: "6:30 – 8:15 p.m.",
    location: TBD,
    summary: "An evening in SGSF’s leadHERship Series, where rising leadHERs learn from industry leaders.",
    note: "Open to the Public.",
    registerUrl: LEADHERSHIP_SERIES_REGISTER,
  },
  {
    slug: "board-meeting-august-2027",
    kind: "board",
    name: "Board Meeting",
    date: "2027-08-24",
    time: "6:30 – 8:30 p.m.",
    location: VIRTUAL,
    summary: "A regular meeting of the SGSF Board of Directors.",
  },
  {
    slug: "leadhership-series-october-2027",
    name: "leadHERship Series",
    date: "2027-10-26",
    time: "6:30 – 8:15 p.m.",
    location: TBD,
    summary: "An evening in SGSF’s leadHERship Series, where rising leadHERs learn from industry leaders.",
    note: "Open to the Public.",
    registerUrl: LEADHERSHIP_SERIES_REGISTER,
  },
  {
    slug: "board-meeting-november-2027",
    kind: "board",
    name: "Board Meeting",
    date: "2027-11-08",
    time: "6:30 – 8:30 p.m.",
    location: VIRTUAL,
    summary: "A regular meeting of the SGSF Board of Directors.",
  },
  // Recent highlights. Dates are from SGSF's 2026–27 member calendar.
  {
    slug: "ignite-possibilities-2026",
    name: "IGNITE Possibilities",
    date: "2026-10-13",
    location: "Ion Houston, 4201 Main Street, Houston, TX 77002",
    summary: "A day of career exploration and professional development for high school, early college and invited 8th-grade SUPERGirls.",
  },
  {
    slug: "ai-bootcamp-microsoft-2026",
    name: "AI Bootcamp with Microsoft",
    date: "2026-09-12",
    location: "Ion Houston, 4201 Main Street, Houston, TX 77002",
    summary: "SUPERGirl members built AI skills in a hands-on bootcamp with Microsoft.",
    image: photos.microsoftThankYou,
  },
];

const today = () => new Date().toISOString().slice(0, 10);
const byDate = (a: SgsfEvent, b: SgsfEvent) => a.date.localeCompare(b.date);
const isBoard = (e: SgsfEvent) => e.kind === "board";

/** Public events only: board dates are listed separately. */
export const upcomingEvents = () => events.filter((e) => e.date >= today() && !isBoard(e)).sort(byDate);
export const pastEvents = () => events.filter((e) => e.date < today() && !isBoard(e)).sort((a, b) => byDate(b, a));
export const upcomingBoardDates = () => events.filter((e) => e.date >= today() && isBoard(e)).sort(byDate);

// The three Wix posts were photo-only (title and cover image, no text).
export const news: NewsPost[] = [
  { slug: "sgsf-turns-9", title: "#SGSFTurns9", date: "2025-04-14", cover: newsImages.turns9, body: [] },
  { slug: "sgsf-in-the-community-kiik-network", title: "SGSF in the Community: Kiik Network", date: "2025-04-14", cover: newsImages.kiik, body: [] },
  { slug: "open-house-25", title: "Open House ’25", date: "2025-04-14", cover: newsImages.openHouse, body: [] },
];

export const getPost = (slug: string) => news.find((p) => p.slug === slug);

export const galleryAlbums: GalleryAlbum[] = [
  { title: "Family STEM Day ’23", href: "https://supergirlsshinefoundation.pixieset.com/familystemday23/", cover: galleryImages.familyStemDay },
  { title: "A Day in the Life of Clean Tech @ Syzygy Plasmonics", href: "https://supergirlsshinefoundation.pixieset.com/adayinthelifeofcleantechsyzygyplasmonics/", cover: galleryImages.syzygy },
  { title: "Texas A&M College Visit", href: "https://supergirlsshinefoundation.pixieset.com/texasaandmcollegevisit/", cover: galleryImages.texasAm },
  { title: "Ladies & Girls Tea", href: "https://supergirlsshinefoundation.pixieset.com/ladiesandgirlstea/", cover: galleryImages.tea },
];
