import { peopleImages, photos } from "./images";
import type { Partner, Person, Stat } from "./types";

// Copy migrated from the Wix site (about-us, our-founder, meet-our-board,
// partners, become-a-sponsor), lightly edited for typos.

// Mission, vision, core values and impact figures: supplied by SGSF, December 2026.

export const mission = "To equip untapped talent with STEM+ workforce opportunities through early exposure to advance their economics.";

export const vision =
  "To bridge economic & sustainable gaps in family, business, & community by creating a STEM pipeline of skilled talent, enabling underserved girls to thrive in leadership, workforce & careers that have traditionally been dominated by men.";

export const coreValues = {
  values: ["Innovation", "Transformation", "Partnerships", "Community"],
  note: "All matter in the work and IMPACT we create together.",
};

export const impactStatement =
  "Since our establishment in 2016, SGSF has served more than 3,100 students, from middle school to the collegiate level, and young professionals through SGSF Workforce STEM career development programs.";

export const systemicGaps = {
  title: "We stand where systemic gaps meet untapped potential.",
  body: "SGSF has served girls in communities hit hardest by poverty, underfunded schools, and digital exclusion across Houston and surrounding areas. We don’t just open doors to STEM. We walk girls through them, with the mentorship, resources, and opportunity to go all the way.",
};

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
  "Since then, SGSF has served more than 3,100 students, from middle school to the collegiate level, and young professionals through its Workforce STEM career development programs.",
  "Studies show women make up half of the total U.S. college-educated workforce but only 28% of the science and engineering workforce (NSF, 2018), and women of color are even less represented. That is why we work to increase the number of our girls in STEM classes, degrees and careers, a goal we can achieve with community partners, sponsors and mentors like you.",
];

export const impactStats: Stat[] = [
  { value: "3,100+", label: "Students and young professionals served since 2016" },
  { value: "100%", label: "Of our students graduate from high school" },
  { value: "87%", label: "Declare STEM as their college major" },
  { value: "82%", label: "Attend college debt-free" },
  { value: "91%", label: "Earn graduate degrees" },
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
  { name: "Microsoft", logo: logo("microsoft", 617, 177, "Microsoft") },
  { name: "Halliburton Charitable Foundation", logo: logo("halliburton-foundation", 650, 158, "Halliburton Charitable Foundation") },
  { name: "ExxonMobil Foundation", logo: logo("exxonmobil-foundation", 225, 73, "ExxonMobil Foundation") },
  { name: "TC Energy", logo: logo("tc-energy", 734, 214, "TC Energy") },
  { name: "New York Life Foundation", logo: logo("new-york-life-foundation", 559, 206, "New York Life Foundation"), logoScale: 1.15 },
  { name: "Houston Methodist", logo: logo("houston-methodist-navy", 1218, 448, "Houston Methodist") },
  { name: "Flowserve Cares", logo: logo("flowserve-cares", 415, 394, "Flowserve Cares") },
  { name: "Air Liquide", logo: logo("air-liquide", 390, 152, "Air Liquide"), logoScale: 1.12 },
  { name: "Civitas", logo: logo("civitas", 800, 242, "Civitas") },
  { name: "CI&T", logo: logo("ci-and-t", 626, 285, "CI&T") },
  { name: "ResMan", logo: logo("resman", 406, 116, "ResMan") },
  { name: "HomeBank", logo: logo("homebank", 223, 78, "HomeBank") },
  { name: "Pearland Innovation Hub", logo: logo("pearland-innovation-hub-blue", 642, 282, "Pearland Innovation Hub"), logoScale: 1.15 },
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
  { title: "Develop workforce-ready STEM talent", body: "Through mentorships, internships, scholarships and entrepreneurship labs, partners join us in equipping underserved girls and young women with the real-world skills industry demands." },
  { title: "Strengthen Houston’s future workforce", body: "Partners enable SGSF to align programming with the rapidly changing needs of the energy, technology, healthcare, aviation and sustainability sectors." },
  { title: "Advance economic mobility", body: "Their support gives our rising leadHERs access to paid career experiences, certifications, scholarships and pathways that elevate earning potential." },
  { title: "Fuel innovation and competitiveness", body: "Partners build a diverse, prepared and ambitious STEM talent pool, improving retention, broadening perspectives and expanding the leadership pipeline." },
];
