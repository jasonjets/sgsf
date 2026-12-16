import { galleryImages, newsImages, photos } from "./images";
import type { GalleryAlbum, NewsPost, SgsfEvent } from "./types";

// Events from the Wix site. All are in the past; new dates come from SGSF.
// The "Skylines Picnic" (New York) listing looked like leftover template
// content and was not carried over (see CONTENT-TODO.md).
export const events: SgsfEvent[] = [
  {
    slug: "supergirls-annual-gathering-2025",
    name: "SUPERGirls Annual Gathering",
    date: "2025-09-25",
    location: "Houston, TX",
    summary: "We meet for the future: SUPERGirls, families, mentors and partners kick off the program year together.",
    image: photos.studentsListening,
  },
  {
    slug: "ladies-girls-leadhers-tea-2025",
    name: "Ladies & Girls leadHERs Tea",
    date: "2025-04-19",
    location: "Houston, TX",
    summary: "It’s back! An afternoon connecting SUPERGirls with women leading across Houston.",
    image: photos.leadhersTea,
  },
];

const today = () => new Date().toISOString().slice(0, 10);
export const upcomingEvents = () => events.filter((e) => e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
export const pastEvents = () => events.filter((e) => e.date < today()).sort((a, b) => b.date.localeCompare(a.date));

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
