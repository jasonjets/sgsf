import { peopleImages, photos } from "./images";
import type { Partner, Person, Stat } from "./types";

// Copy migrated from the Wix site (about-us, our-founder, meet-our-board,
// partners, become-a-sponsor), lightly edited for typos.

export const mission = "To equip underserved girls and women with STEM opportunities through early exposure.";

export const vision =
  "A national STEM workforce and entrepreneurial pipeline with diverse talent through access, equity and sustainability.";

export const beliefs =
  "We believe that every single girl can triumph, conquer, SHINE and be the best version of herself. Being a SUPERGirl is a mindset that, when developed, IMPACTs others to believe it too! Our organization is here to prove that girls can become the professional, the leader and the woman who will change the world in her own special way through STEM, innovation and leadership.";

export const creed = [
  "I am worth it.",
  "I can and I will try.",
  "I will show up willing to do my best.",
  "I am a gift to the Universe that’s precious and irreplaceable.",
  "My name is powerful.",
  "I am created to soar.",
  "I am designed to love and be loved.",
  "My body is my temple. I will protect and preserve it.",
];

export const history = [
  "SUPERGirls SHINE Foundation (SGSF) was established on March 11, 2016, as a 501(c)(3) tax-exempt organization focused on STEM, innovation and leadHERship for girls ages 10–17 in underserved and underrepresented communities.",
  "To date, we have reached over 2,000 SUPERGirls and 107 women leadHERs in industry, worked with more than 9 school districts and 6 university and college partners, and mentored 46 VIP Members.",
  "Studies show women make up half of the total U.S. college-educated workforce but only 28% of the science and engineering workforce (NSF, 2018), and women of color are even less represented. That is why we work to increase the number of our girls in STEM classes, degrees and careers, a goal we can achieve with community partners, sponsors and mentors like you.",
];

/** Figures as published on the old site. SGSF to confirm before launch (CONTENT-TODO.md). */
export const impactStats: Stat[] = [
  { value: "2,700+", label: "Girls and young women impacted since 2016" },
  { value: "200+", label: "Girls each year in industry-led, hands-on STEM experiences" },
  { value: "100%", label: "Of SUPERGirls graduate from high school" },
  { value: "9", label: "School districts served, with 6 university and college partners" },
];

export const sponsorImpact = [
  "For every SUPERGirl mentored, 5 additional girls are impacted through influence, engagement and community.",
  "On average, 200 to 235 girls each year experience industry-led, hands-on STEM experiences.",
  "When reached in grades 5–8, more than 86% move into high school on a STEM-emphasized track.",
  "School partners see fewer disciplinary infractions, better attendance, greater parent involvement and more interest in STEM courses and activities.",
  "100% of SUPERGirls graduate from high school.",
];

export const founder = {
  person: {
    name: "Loretta Williams Gurnell",
    role: "Founder & CEO, B.S., M.Ed.",
    photo: peopleImages.loretta,
    linkedin: "https://www.linkedin.com/in/loretta-williams-gurnell-b-s-m-ed-a6811535",
  } satisfies Person,
  photo: photos.founderSpeaking,
  quote:
    "Simply put, when consistent Exposure plus Access with tangible Opportunity is shared, given and embraced by girls and women in underserved communities, families, businesses and communities are strengthened.",
  story: [
    "It was in the wake of my middle school science teaching experience that I realized girls who look like me were not engaged in science and ran from math. Although I saw this in previous positions, as the first Black higher education director of development and as a resource development director in the nonprofit sector, I remember Kelly’s impact on me as a middle school science educator.",
    "Kelly was a 6th-grade girl who was shy with me at first, yet lit up one-on-one. She struggled with applying the content, terms and formulas, and if math was involved, she rarely raised her hand. She was not alone. After digging deeper, I found that many of her female peers shared the same lack of confidence and fear of being wrong, and frankly said science and math are for boys. I couldn’t believe it. I love science and math!",
    "As a DEI and nonprofit strategist, STEM influencer and community builder, I’ve committed my career to making sure every girl in my reach, every rising leadHER, gains exposure and access to the tools, tips, strategies and networks that build her self-awareness and confidence now, like Kelly. Kelly graduated from high school with honors, earning A’s in math and science and leading on her debate team, and is now pursuing a college degree in veterinary and animal science.",
    "With your donations and partnerships, girls like Kelly become leadHERs today, building a better family, business, economy and community for us all.",
  ],
};

export const board: Person[] = [
  { name: "Clintarista “Re” Kenebrew", role: "Board Chair", org: "VP HR, Bureau Veritas", photo: peopleImages.re, linkedin: "https://www.linkedin.com/in/re-kenebrew-57528317" },
  { name: "Ashley M. Moore", role: "Board Leader", org: "Advisor, Government & Public Affairs / CSR / Corporate Relations, CITGO", photo: peopleImages.ashley, linkedin: "https://www.linkedin.com/in/ashley-m-moore-mba-ccc-0a711554" },
  { name: "Loretta Williams Gurnell", role: "Founder", org: "Workforce, Nonprofit & Innovation Strategist, Consultant and Community Builder", photo: peopleImages.loretta, linkedin: "https://www.linkedin.com/in/loretta-williams-gurnell-b-s-m-ed-a6811535" },
  { name: "Jill Sweeney", role: "Interim Secretary", org: "Strategy Director, HPE", photo: peopleImages.jill, linkedin: "https://www.linkedin.com/in/jillsweeney" },
  { name: "Sravani “Srav” Gullapelli, Ph.D.", role: "Board Leader", org: "Global Technology Manager, Shell", photo: peopleImages.srav, linkedin: "https://www.linkedin.com/in/sravanigullapalli" },
];

export const advisors: Person[] = [
  { name: "D’Juanna Hasberry", role: "Technical Manager, UBD Acquisitions & Divestments" },
  { name: "Marilyn S. Sims", role: "Shareholder, Weycer, Kaplan, Pulaski & Zuber, P.C." },
  { name: "Alana M. Hill, PMP", role: "CEO, The Ms. Engineer Way" },
  { name: "Diana Urelius", role: "Sr. Manager, Trade Compliance, Mitsubishi Logisnext Americas Inc." },
];

export const boardRecruiting =
  "Our board is a team of diverse professionals serving as fiduciary leaders: raising capital to sustain SGSF’s mission and guiding strategic planning by sharing their circle of influence, time, talent, treasure and financial giving. Interested in serving? Email a cover letter and your latest résumé to the nominating committee.";

const logo = (file: string, width: number, height: number, name: string) => ({
  src: `/images/partners/${file}.jpg`,
  width,
  height,
  alt: `${name} logo`,
});

/** "2024 Sponsors" from the old Sponsor page. */
export const sponsors: Partner[] = [
  { name: "Microsoft", logo: logo("microsoft", 800, 359, "Microsoft") },
  { name: "Halliburton Charitable Foundation", logo: logo("halliburton-foundation", 800, 418, "Halliburton Charitable Foundation") },
  { name: "ExxonMobil Foundation", logo: logo("exxonmobil-foundation", 300, 200, "ExxonMobil Foundation") },
  { name: "TC Energy", logo: logo("tc-energy", 800, 419, "TC Energy") },
  { name: "New York Life Foundation", logo: logo("new-york-life-foundation", 750, 340, "New York Life Foundation") },
  { name: "Houston Methodist", logo: logo("houston-methodist", 800, 504, "Houston Methodist") },
  { name: "Flowserve Cares", logo: logo("flowserve-cares", 800, 800, "Flowserve Cares") },
  { name: "Air Liquide", logo: logo("air-liquide", 474, 266, "Air Liquide") },
  { name: "Civitas", logo: logo("civitas", 800, 400, "Civitas") },
  { name: "CI&T", logo: logo("ci-and-t", 800, 600, "CI&T") },
  { name: "ResMan", logo: logo("resman", 474, 266, "ResMan") },
  { name: "HomeBank", logo: logo("homebank", 223, 78, "HomeBank") },
  { name: "Pearland Innovation Hub", logo: logo("pearland-innovation-hub", 800, 200, "Pearland Innovation Hub") },
];

export const schoolPartners = {
  src: "/images/partners/school-partners.jpg",
  width: 413,
  height: 636,
  alt: "Logos of SGSF school and university partners, including KIPP Mosaic, Harmony Public Schools, the University of Houston and the University of Houston–Downtown",
};

export const partnersIntro = [
  "At SUPERGirls SHINE Foundation, we believe the future of Houston’s STEM workforce depends on bold, collaborative partnerships that unlock opportunity for the next generation of rising leadHERs. Our partners are more than supporters: they are co-architects of a talent pipeline that expands access, accelerates economic mobility and strengthens the innovation capacity of our region.",
];

export const partnerReasons = [
  { title: "Develop workforce-ready STEM talent", body: "Through mentorships, internships, scholarships and entrepreneurship labs, partners help us equip underserved girls and young women with the real-world skills industry demands." },
  { title: "Strengthen Houston’s future workforce", body: "Partners enable SGSF to align programming with the rapidly changing needs of the energy, technology, healthcare, aviation and sustainability sectors." },
  { title: "Advance economic mobility", body: "Their support gives our rising leadHERs access to paid career experiences, certifications, scholarships and pathways that elevate earning potential." },
  { title: "Fuel innovation and competitiveness", body: "Partners help build a diverse, prepared and ambitious STEM talent pool, improving retention, broadening perspectives and expanding the leadership pipeline." },
];
