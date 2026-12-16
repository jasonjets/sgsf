# Content to confirm with SGSF before launch

Everything on the site came from the old Wix site (supergirlsshine.wixsite.com/my-site-1). The items below were missing, out of date, or contradicted each other there. Where a value is unknown, the site hides it rather than showing a placeholder.

## Needed for launch

- [ ] **Contact email and phone.** The site uses `Grow@SUPERGirlsSHINE.com` (from the old pre-footer). Is it monitored? Is there a public phone number? → `content/site.ts`
- [ ] **EIN.** Shown on Donate and in the footer once added. → `content/site.ts`
- [ ] **Zeffy donation form URL.** Until it's set, Donate shows mail-in giving only. → `NEXT_PUBLIC_ZEFFY_DONATE_URL`
- [ ] **Mailing address.** The footer address is in Pearland (2800 E Broadway Ste C PMB 318). Confirm it's current.
- [ ] **Impact numbers.** The old site disagreed with itself: 2,743 vs 2,700+ vs 2,000+ vs "2K" girls impacted, and 82% vs 87% declaring a STEM major. The site now shows 2,700+ girls impacted, 200+ girls a year, a 100% high school graduation rate, and 9 districts with 6 university partners. Confirm each, with a year. → `content/about.ts`
- [ ] **Who receives form notifications.** Email address(es) for `SGSF_NOTIFY_EMAIL`.
- [ ] **Sending domain for email.** To verify supergirlsshine.com in Resend, SGSF needs to add DNS records at Bluehost, or at Cloudflare if DNS moves.
- [ ] **High-resolution logo.** The only file on Wix was 225 px. The site currently uses a vector recreation of the sunburst (`components/brand/sunburst.tsx`).
- [ ] **Privacy policy and terms:** legal review. Also set how long to keep form data about minors.

## Nice to have

- [ ] **Upcoming events (2026–27).** All events on Wix were from 2025. → `content/events.ts`. Add a Zeffy ticket link for each.
- [ ] **Success stories.** The Wix page had three titles (Joanna Carter, Echa Manander, Riley) but no stories. Stories need permission from the girls and their parents.
- [ ] **News posts.** The three Wix posts (Apr 14, 2025) were photo-only. Is there text to add, or newer news?
- [ ] **Which programs are active:**
  - Workforce Bootcamps and Alumna & Allies pages were empty on Wix and weren't carried over.
  - Is the 2026–27 40/40 application open?
  - Are Wix Groups (Parent Connection Team) still used?
- [ ] **Sponsorship packet PDF.** The old "Download sponsorship packet" link had no file.
- [ ] **SUPERLady Soirée.** Next date, and the nomination process. The old page asked for 2025 nominations.
- [ ] **Board recruiting.** The old deadline (March 15, 2025) was removed. Is there a new one?
- [ ] **Board titles.** Old copy said "Board ChairLady"; the site says "Board Chair". Confirm the preferred title.
- [ ] **"Skylines Picnic" (New York, Sep 2025).** It looked like leftover template content and wasn't carried over. Confirm.
- [ ] **Photo consent.** Confirm SGSF has media releases for the girls who appear in photos.
- [ ] **YMCA screenshots.** The owner likes ymca.org. 2–3 screenshots of what she likes would let us borrow those patterns.

## Fixed from the old site

- Placeholder contact details (`info@mysite.com`, `123-456-7890`), Wix's own social links, "LinkedIn goes here", and the template "Our Team" and "Our Founder" pages are gone.
- The broken sponsor email, the SUPERLady nomination link, "Member Login", and the shared Volunteer/Mentor form are replaced by working forms.
- Every old Wix URL redirects to its new page (`next.config.ts`).
- The logo labeled "cit9476" is CI&T, not CITGO.
