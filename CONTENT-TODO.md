# Content to confirm with SGSF before launch

Everything on the site came from the old Wix site (supergirlsshine.wixsite.com/my-site-1). The items below were missing, out of date, or contradicted each other there. Where a value is unknown, the site hides it rather than showing a placeholder.

## Needed for launch

- [ ] **Contact email and phone.** The site uses `Grow@SUPERGirlsSHINE.com` (from the old pre-footer). Is it monitored? Is there a public phone number? → `content/site.ts`
- [ ] **Mailing address.** The footer address is in Pearland (2800 E Broadway Ste C PMB 318). Confirm it's current.
- [ ] **Who receives form notifications.** Email address(es) for `SGSF_NOTIFY_EMAIL`.
- [ ] **Sending domain for email.** To verify supergirlsshine.com in Resend, SGSF needs to add DNS records at Bluehost, or at Cloudflare if DNS moves.
- [ ] **High-resolution logo.** The only file on Wix was 225 px. The site currently uses a vector recreation of the sunburst (`components/brand/sunburst.tsx`).
- [ ] **Privacy policy and terms:** legal review. Also set how long to keep form data about minors.

## From the owner's December 2026 copy edits

- [x] **The full SUPERGirls CREED.** All 12 lines are on the site, centered and unnumbered, credited "© 2014 Written By: Loretta Williams Gurnell". → `content/about.ts`
- [ ] **One CREED line to confirm.** The site reads "I am **a** gift to the Universe that's precious and irreplaceable", matching the old Wix wording. The December 2026 text read "I am gift to the Universe". Confirm which is the author's intent. → `content/about.ts`
- [x] **New board members:** titles, headshots and LinkedIn links are on the site.
- [x] **Loretta's headshot** updated (December 2026).
- [x] **2027 event dates.** The nine public events and five board dates supplied in December 2026 are on the site. → `content/events.ts`
- [ ] **2027 venues still to be announced:** leadHERship Series (June and October). **Confirm with Andrea** that the Ion is available for the End of the Year Wrap-Up (May 11). The Board Retreat shows only "In person": add the venue if it should be public. → `content/events.ts`
- [x] **Registration.** Per-event Register links were removed at SGSF's request. One "Connect with SGSF" button sits under the calendar instead, pointing at the Microsoft Form. → `connectEventsUrl` in `content/site.ts`
- [ ] **Per-event ticketing, later.** When Zeffy pages exist, decide whether to bring back a Register link on each event card in place of the single button.
- [ ] **`origin=QRCode` on the Connect link.** The URL SGSF supplied carries Microsoft's QR-code origin tag, so website responses will be labelled as QR scans in the Forms results. Drop `&origin=QRCode` if the tally matters. → `content/site.ts`
- [x] **Board dates are public and virtual.** The five Board of Directors dates sit in a compact list below the public calendar on /events, each marked "Virtual". → `content/events.ts`
- [ ] **Mentor form: employment status options.** The dropdown offers "Employed" and "Retired" only. Add any others SGSF wants.
- [ ] **Waiting-list follow-up.** Mentorship-program forms now land in the database as a waiting-list entry (contact + submission). Decide who sends the CIA invitations and news, and from which list, so the promise in the confirmation email is kept.
- [ ] **One sentence to confirm:** "SGSF is the premiere workforce development pipeline advancing economics through STEM education, mentorships, internships, scholarships, and business entrepreneurships to leadHERship." The supplied wording read "pipeline advances economics"; the site uses "advancing". → `content/site.ts`
- [ ] **Mentorship highlight wording.** The first bullet reads "Are matched with an industry leader mentor". The edit sheet wrote "Are matched industry leader mentor"; confirm which you want. → `content/programs.ts`

## From the owner's December 2026 update

- [x] Mission, vision, core values, impact figures, menu structure, Zeffy form, Tax ID: all on the site now.
- [ ] **Global Pen Pal Program:** who it's for, how it works, how to sign up. The page currently says details are coming soon. → `content/programs.ts`
- [x] **IMPACT Report:** the #SUPERGirlsInSTEM Day 2024 report is on /impact#report. To post a newer one, replace `latestImpactReport` in `content/about.ts` and add its PDF to `public/reports/`.
- [ ] **Newsletters:** past issues (PDFs or links), for /impact#newsletters.
- [ ] **Mission wording:** confirm "to advance their economics" is the intended phrasing.
- [ ] **Connect with us** goes to her Microsoft Form for now. Once the database is connected, decide whether to switch it to the site's own contact form, so everything lands in one place.
- [x] **Collegiate Ambassadors** removed from the site (December 2026); old URLs redirect to /programs. SUPERLady NetWORK was removed too (December 2026) and its URLs redirect to /programs.

## From the CEO's December 22, 2026 notes

- [ ] **Stacy Canady's headshot** for the Leadership Team. Her card shows initials until it arrives; add it to the "Photos for website" folder. → `content/about.ts`
- [ ] **School & University Affiliates logos.** They were cut from one small logo sheet, so they're low resolution; sharper files would look better. Three logos show no school name (green M, SH Spartans, and the chief mascot): confirm which schools they are, for their alt text. → `content/about.ts`, `public/images/schools/`
- [ ] **ExxonMobil photo** for Become a Mentor (under the text on the left) is still needed. The Pen Pal, Volunteer and Ichha photos are in.
- [ ] **Recent highlight dates.** AI Bootcamp with Microsoft is dated Sept 12, 2026 (the BOOTCAMP on the member calendar), and IGNITE Possibilities is Oct 13, 2026. Confirm both.
- [ ] **Mission wording.** Now "To equip underserved girls with STEM+ opportunities…". The note wrote "STEM +" with a space.

## Nice to have

- [ ] **Success stories.** The Wix page had three titles (Joanna Carter, Echa Manander, Riley) but no stories. Stories need permission from the girls and their parents.
- [ ] **News posts.** The three Wix posts (Apr 14, 2025) were photo-only. Is there text to add, or newer news?
- [ ] **Which programs are active:**
  - Workforce Bootcamps and Alumna & Allies pages were empty on Wix and weren't carried over.
  - Is the 2026–27 40/40 application open?
  - Are Wix Groups (Parent Connection Team) still used?
- [ ] **Sponsorship packet PDF.** The old "Download sponsorship packet" link had no file.
- [ ] **Board recruiting.** The old deadline (March 15, 2025) was removed. Is there a new one?
- [ ] **"Skylines Picnic" (New York, Sep 2025).** It looked like leftover template content and wasn't carried over. Confirm.
- [ ] **Photo consent.** Confirm SGSF has media releases for the girls who appear in photos.
- [ ] **YMCA screenshots.** The owner likes ymca.org. 2–3 screenshots of what she likes would let us borrow those patterns.

## Fixed from the old site

- Placeholder contact details (`info@mysite.com`, `123-456-7890`), Wix's own social links, "LinkedIn goes here", and the template "Our Team" and "Our Founder" pages are gone.
- The broken sponsor email, the SUPERLady nomination link, "Member Login", and the shared Volunteer/Mentor form are replaced by working forms.
- Every old Wix URL redirects to its new page (`next.config.ts`).
- The logo labeled "cit9476" is CI&T, not CITGO.
