import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 16, 2026">
      <p>By using this website, you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2>Use of the site</h2>
      <p>
        This site shares information about {site.name} and lets you apply for programs, volunteer, contact us and give. Please
        provide accurate information and do not misuse the site or its forms.
      </p>

      <h2>Content</h2>
      <p>
        Text, photos and logos on this site belong to SGSF or to their respective owners and may not be reused without permission.
        Partner and sponsor logos are shown with appreciation and do not imply any other endorsement.
      </p>

      <h2>Donations</h2>
      <p>
        Online donations are processed by Zeffy under its own terms. SGSF is a 501(c)(3) nonprofit, and donations are
        tax-deductible as allowed by law.
      </p>

      <h2>Links to other sites</h2>
      <p>This site links to other websites, such as photo galleries and social media. We are not responsible for their content or practices.</p>

      <h2>No warranty</h2>
      <p>The site is provided “as is.” We work to keep information accurate and current, but we do not guarantee that it is complete or error-free.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
