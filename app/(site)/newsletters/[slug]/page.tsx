import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/site/bits";
import { CtaTrio, NewsletterCard } from "@/components/site/blocks";
import { getNewsletter, newsletters } from "@/content/newsletters";
import { fmtDate } from "@/lib/format";

export function generateStaticParams() {
  return newsletters.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const issue = getNewsletter((await params).slug);
  if (!issue) return {};
  return { title: issue.title, description: issue.summary, openGraph: { type: "article", images: [{ url: issue.cover.src, alt: issue.cover.alt }] } };
}

export default async function NewsletterPage({ params }: { params: Promise<{ slug: string }> }) {
  const issue = getNewsletter((await params).slug);
  if (!issue) notFound();
  const more = newsletters.filter((n) => n.slug !== issue.slug);

  return (
    <>
      <article>
        <Section className="pb-8 sm:pb-10">
          <div className="mx-auto max-w-3xl">
            <Link href="/impact#newsletters" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" aria-hidden /> All newsletters
            </Link>
            <time dateTime={issue.date} className="mt-6 block text-sm font-medium text-brand-teal">
              {fmtDate(issue.date, "long")}
            </time>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{issue.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{issue.summary}</p>
            <p className="mt-6 text-sm text-muted-foreground">
              {issue.pages} pages. Use the arrows below the newsletter to turn the page.
            </p>
            <div className="mt-3 aspect-[17/23.5] overflow-hidden rounded-2xl border bg-muted shadow-sm">
              <iframe
                src={`${issue.canvaUrl}?embed`}
                title={`${issue.title} newsletter`}
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </Section>
      </article>
      {more.length > 0 && (
        <Section className="bg-secondary/60">
          <h2 className="text-2xl font-semibold">More newsletters</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((n) => (
              <NewsletterCard key={n.slug} issue={n} />
            ))}
          </div>
        </Section>
      )}
      <CtaTrio />
    </>
  );
}
