import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { Providers } from "@/components/providers/providers";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SUPERGirls SHINE Foundation",
    template: "%s · SUPERGirls SHINE",
  },
  description:
    "Houston nonprofit expanding STEM opportunities for girls through mentorship, scholarships and internships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={jost.variable}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
