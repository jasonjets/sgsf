import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy Policy" };

// NOTE: written to match how this site actually handles data. Have SGSF's
// counsel review it before launch (see CONTENT-TODO.md).

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 23, 2026">
      <p>
        {site.name} (“SGSF,” “we,” “us”) respects your privacy. This policy explains what information we collect through this
        website and through our full program applications, why, and how we protect it.
      </p>

      <h2>What we collect on this website</h2>
      <p>We only collect information you choose to give us through the forms on this site:</p>
      <ul>
        <li>
          <strong>Contact, volunteer, mentor and sponsor forms:</strong> your name, email, direct cell number, and the details you
          enter (for example, your employer, job title, whether your employer matches gifts, and how and when you’d like to get
          involved).
        </li>
        <li>
          <strong>Waiting-list forms for girls in 8th–12th grade:</strong> completed by a parent or guardian. We collect the parent or
          guardian’s name, email and direct cell number, whether their employer matches gifts, an annual average income range, how
          many people live in the home and the home ZIP code, plus the girl’s first name, grade, school and the school’s ZIP code.
          We ask for the household answers so we can assess alignment with SGSF’s mission before inviting a full application. These
          website forms do not ask for a child’s email address, phone number or date of birth.
        </li>
        <li>
          <strong>Project-Based Internship Program interest forms:</strong> applicants share their name, contact details, school, major and
          graduation year, and tell us they are 18 or older. We do not independently verify an applicant’s age.
        </li>
        <li>
          <strong>Newsletter:</strong> your email address.
        </li>
      </ul>

      <h2>Full program applications</h2>
      <p>
        When we invite a student to fully apply for a program, the application asks for more information than the website forms do:
      </p>
      <ul>
        <li>
          <strong>Mentorship and membership applications</strong> (girls in 8th–12th grade): the student’s own contact details,
          such as her email address and cell phone number, along with the information needed to enroll her in the program.
        </li>
        <li>
          <strong>Project-Based Internship Program applications:</strong> the applicant’s date of birth and other personal details needed to
          enroll them in the program.
        </li>
      </ul>
      <p>
        We use this information only to run our programs and to stay in touch with participants and their families, and we protect
        it the same way as the information collected on this website.
      </p>

      <h2>Children’s privacy</h2>
      <p>
        This website is not directed to children under 13, and we do not knowingly collect personal information directly from
        children under 13. Waiting-list forms and applications for our programs for girls are completed by a parent or legal guardian. If you believe a
        child has sent us personal information, please contact us and we will delete it.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your message, review your form and contact you about SGSF programs, events and volunteering.</li>
        <li>
          To keep waiting-list families in the loop, including invitations to Community IMPACT Activations (CIA) and news about when
          applications open.
        </li>
        <li>To send SGSF news if you subscribed. You can unsubscribe at any time.</li>
      </ul>
      <p>We do not sell or rent your personal information.</p>

      <h2>Service providers</h2>
      <p>We use trusted providers to run this site, who process information only on our behalf:</p>
      <ul>
        <li>Vercel, to host the website.</li>
        <li>Neon, to store form submissions securely.</li>
        <li>Resend, to send form notifications and confirmation emails.</li>
        <li>Cloudflare Turnstile, to protect our forms from spam.</li>
        <li>Zeffy, to process online donations, under Zeffy’s own privacy policy.</li>
      </ul>

      <h2>Keeping your information safe</h2>
      <p>
        Form submissions are stored in an access-restricted database and are only available to authorized SGSF staff. We keep
        information only as long as we need it for the purposes above.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete the information you’ve shared by emailing{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Contact</h2>
      <p>
        {site.name}, {site.mailingAddress.join(", ")} · <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalPage>
  );
}
