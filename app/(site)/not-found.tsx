import { ArrowRight } from "lucide-react";
import { Section } from "@/components/site/bits";
import { ButtonLink } from "@/components/site/button-link";

export default function NotFound() {
  return (
    <Section className="text-center">
      <p className="text-sm font-semibold tracking-[0.2em] text-brand-teal uppercase">Page not found</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">We couldn’t find that page.</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">It may have moved when we launched our new website.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" className="h-11 rounded-full px-6 text-base">
          Go home <ArrowRight />
        </ButtonLink>
        <ButtonLink href="/get-involved#contact" variant="outline" className="h-11 rounded-full px-6 text-base">
          Contact us
        </ButtonLink>
      </div>
    </Section>
  );
}
