import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | STEM opportunities for Houston girls`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/images/photos/group-banner-steps.jpg", width: 2000, height: 1350, alt: "SUPERGirls and mentors holding a SUPERGirls banner" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b4a63" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
