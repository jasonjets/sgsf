import type { Metadata } from "next";
import { PageHero, Section } from "@/components/site/bits";
import { CtaTrio, NewsCard } from "@/components/site/blocks";
import { news } from "@/content/events";

export const metadata: Metadata = {
  title: "News",
  description: "News and highlights from SUPERGirls SHINE Foundation.",
};

export default function NewsPage() {
  const posts = [...news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero eyebrow="News" title="SUPERGirl news" lead="Highlights from SGSF programs, events and our community." />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <NewsCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>
      <CtaTrio />
    </>
  );
}
