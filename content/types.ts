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
  image?: Img;
};

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  cover: Img;
  body: string[];
};

export type GalleryAlbum = { title: string; href: string; cover: Img };

export type Stat = { value: string; label: string };
