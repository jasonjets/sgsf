// Content shapes. Kept CMS-friendly: when SGSF picks a CMS, its documents map
// onto these types and the pages don't change.

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavItem = { href: string; label: string; external?: boolean; children?: NavItem[] };

export type Program = {
  slug: string;
  /** Shown in the menu and on the home page. Others are listed lower on /programs. */
  featured?: boolean;
  name: string;
  audience: string;
  summary: string;
  image: Img;
  intro: string[];
  highlightsTitle?: string;
  highlights?: string[];
  benefits?: { title: string; items: string[] };
  cta: { label: string; href: string };
  /** Zeffy donation form for this program, embedded on its page. */
  donateUrl?: string;
  /** YouTube videos shown under the hero. A video without youtubeId shows a
   *  "coming soon" placeholder over its poster photo. */
  videos?: { eyebrow: string; title: string; lead?: string; items: { title: string; caption?: string; youtubeId?: string; poster: Img }[] };
};

export type Person = {
  name: string;
  role: string;
  org?: string;
  photo?: Img;
  linkedin?: string;
};

export type Partner = {
  name: string;
  logo: Img;
  url?: string;
  /** Size tweak for logos whose artwork reads small (1 = normal). */
  logoScale?: number;
};

export type SgsfEvent = {
  slug: string;
  /** "board" dates are governance meetings, listed apart from the public calendar. */
  kind?: "public" | "board";
  name: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  time?: string;
  location: string;
  summary: string;
  /** Shown in bold after the summary, e.g. "Pre-registration required to attend." */
  note?: string;
  /** Registration form; shows a Register link on upcoming events. */
  registerUrl?: string;
  /** Event flyer. Gives the event its own page (/events/slug) with the flyer shown large. */
  flyer?: Img;
  /** Panelists, listed by name and linked to LinkedIn when there is a link. */
  panelists?: { name: string; role?: string; linkedin?: string }[];
  /** Extra information for the event's own page. */
  details?: { paragraphs?: string[]; list?: { title: string; items: string[] } };
  image?: Img;
};

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  cover: Img;
  body: string[];
};

/** A monthly "Dose of SHINE" newsletter, designed in Canva and shown on the
 *  site through Canva's embed viewer. */
export type Newsletter = {
  slug: string;
  title: string;
  /** ISO date the issue went out. */
  date: string;
  summary: string;
  cover: Img;
  /** Canva public view link ending in /view; the page embeds it with ?embed. */
  canvaUrl: string;
  pages: number;
};

export type GalleryAlbum = { title: string; href: string; cover: Img };

export type Stat = { value: string; label: string };
