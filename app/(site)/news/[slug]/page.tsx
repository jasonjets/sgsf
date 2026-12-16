import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/site/bits";
import { CtaTrio, NewsCard, Photo, Prose } from "@/components/site/blocks";
import { getPost, news } from "@/content/events";
import { fmtDate } from "@/lib/format";

export function generateStaticParams() {
  return news.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: post.title, openGraph: { type: "article", images: [{ url: post.cover.src, alt: post.cover.alt }] } };
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = news.filter((p) => p.slug !== post.slug);

  return (
    <>
      <article>
        <Section className="pb-8 sm:pb-10">
          <Link href="/news" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden /> All news
          </Link>
          <time dateTime={post.date} className="mt-6 block text-sm font-medium text-brand-teal">
            {fmtDate(post.date, "long")}
          </time>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>
          <div className="mt-8 overflow-hidden rounded-3xl">
            <Photo img={post.cover} priority sizes="(min-width: 1280px) 1216px, 100vw" className="aspect-[3/2] max-h-[640px]" />
          </div>
          {post.body.length > 0 && (
            <Prose className="mt-10">
              {post.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
          )}
        </Section>
      </article>
      {more.length > 0 && (
        <Section className="bg-secondary/60">
          <h2 className="text-2xl font-semibold">More news</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((p) => (
              <NewsCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}
      <CtaTrio />
    </>
  );
}
