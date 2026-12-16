import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Accessibility Statement" };

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility Statement" updated="December 16, 2026">
      <p>
        {site.name} wants everyone, including people with disabilities, to be able to learn about our programs, apply, volunteer and
        give through this website.
      </p>

      <h2>Our approach</h2>
      <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. On this site we:</p>
      <ul>
        <li>Describe every meaningful image with alternative text.</li>
        <li>Use clear headings, labeled form fields and visible focus outlines so the site works with a keyboard and screen readers.</li>
        <li>Check color contrast for text and buttons.</li>
        <li>Respect reduced-motion settings for animations.</li>
        <li>Provide a “Skip to content” link on every page.</li>
      </ul>

      <h2>Known limitations</h2>
      <p>
        Some content comes from other services, such as photo galleries on Pixieset and the Zeffy donation form, which we do not
        control. If you have trouble with any of them, contact us and we’ll get you what you need another way.
      </p>

      <h2>Feedback</h2>
      <p>
        If something on this site is hard to use, please tell us at <a href={`mailto:${site.email}`}>{site.email}</a> and include
        the page and what happened. We’ll do our best to respond and fix it.
      </p>
    </LegalPage>
  );
}
