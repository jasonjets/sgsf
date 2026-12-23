import { peopleImages, photos } from "./images";
import type { Partner, Person, Stat } from "./types";

// Copy migrated from the Wix site (about-us, our-founder, meet-our-board,
// partners, become-a-sponsor), lightly edited for typos.

// Mission, vision, core values and impact figures: supplied by SGSF, December 2026.

export const mission = "To equip underserved girls with STEM+ opportunities through early exposure to advance their economics.";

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
  body: "SGSF has served girls in communities hit hardest by poverty, underfunded schools, and digital exclusion across Houston and surrounding areas. We don’t just open doors to STEM. We walk girls through them, with the mentorship, resources, and opportunity to reach their goals.",
};

export const beliefs =
  "Being a SUPERGirl is a mindset that, when developed, nurtured, and encouraged, IMPACT is revealed. SGSF exists to break barriers and build bridges to strengthen the STEM pipeline where untapped talent thrives, SHINES, and collaborates to advance her economics for generations to come. Get connected. There’s a place for you to SHINE with us.";

// The complete CREED, supplied by SGSF in December 2026. Shown centered and
// unnumbered, with the credit set smaller and to the right.
export const creed = {
  title: "SUPERGirls CREED!",
  lines: [
    "I am worth it.",
    "I can and I will try.",
    "I will show up willing to do my best.",
    "I am a gift to the Universe that’s precious and irreplaceable.",
    "My name is powerful.",
    "I am created to soar.",
    "I am designed to love and be loved.",
    "My body is my temple. I will protect and preserve it.",
    "I have the ability to be, do and achieve beyond my imagination.",
    "I will make others feel safe and encourage them with my words and actions.",
    "The best is yet to be revealed from my life.",
    "I am SUPERGirl!",
  ],
  author: "Loretta Williams Gurnell",
  year: 2014,
};

export const history = [
  "SUPERGirls SHINE Foundation (SGSF) was established on March 11, 2016, as a 501(c)(3) tax-exempt organization focused on STEM, innovation and leadHERship for girls ages 10–17 in underserved and underrepresented communities, under the leadHERship of research scientist and STEM educator, Loretta Williams Gurnell.",
  "Through intentional collaborations, strategic partnerships, and a commitment to our mission, our leadership team, mentors, and volunteers have supported more than 3,100 students, from 5th to middle school, to the collegiate level, and young professionals through our Workforce STEM career development programs.",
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
  "On average, 500 to 650 rising leadHERs each year experience industry-led, hands-on STEM and leadHERship experiences.",
  "FACT: When reached in grades 5–8, more than 86% move into high school on a STEM-emphasized track.",
  "FACT: School partners see fewer disciplinary infractions, an increase in attendance, greater parent involvement, reduced teen pregnancy and trafficking, along with an increase in STEM courses, camps, certifications and networks.",
  "100% of SUPERGirls graduate from high school while 82% attend college debt free, 87% declare STEM as a college major, and 91% earn graduate degrees/certifications.",
];

export const founder = {
  person: {
    name: "Loretta Williams Gurnell, B.S., M.Ed., CBSP",
    role: "Founder and Visionary CEO",
    photo: peopleImages.loretta,
    linkedin: "https://www.linkedin.com/in/loretta-williams-gurnell-b-s-m-ed-a6811535",
  } satisfies Person,
  photo: photos.founderSpeaking,
  quote:
    "Simply put, when consistent Exposure plus Access with tangible Opportunity is shared, given and embraced by girls and women in underserved communities, families, businesses and communities are strengthened while economics are advanced.",
  story: [
    "It was in the wake of my middle school science teaching experience that I realized girls who looked like me or from other marginalized communities were not engaged in science, and ran from math. Although I saw this in previous positions, as the first Black higher education director of development and as a resource development director in the nonprofit sector, I remember Kelly’s impact on me as a middle school science educator.",
    "Kelly was a 6th-grade girl who was shy, with me at first, yet lit up one-on-one. She struggled with applying the content, terms, and formulas, and if math was involved, she rarely raised her hand. She was not alone. After digging deeper, I found that many of her female peers shared the same lack of confidence and fear of being wrong, and frankly said, “Science and math are for boys.” I couldn’t believe it. “I love science and math!”",
    "As a research scientist building community, skills, and networks through workforce, nonprofit & business strategies, I’ve committed my career to making sure every girl in my reach, every rising leadHER, gains exposure and access to the tools, tips, strategies and networks that build her self-awareness and confidence now, like Kelly. Kelly graduated from high school with honors, earning A’s in math and science and leading on her debate team, and later pursued her college degree in veterinary and animal science.",
    "With your donations and partnerships, girls like Kelly become leadHERs today, building a stronger family, business, economy, and community for us all.",
  ],
};

// Shown left to right, as SGSF listed them.
export const leadershipTeam: Person[] = [
  { name: "Stacy Canady", role: "Project-Based Internship Specialist", photo: peopleImages.stacy },
  { name: "Loretta Williams Gurnell", role: "Visionary CEO", photo: peopleImages.loretta },
  { name: "Eden Betts", role: "Program IMPACT Specialist", photo: peopleImages.eden },
];

// Steve Rader, Ashley Steele and Sherilyn Williams-Stroud joined in December 2026.
export const board: Person[] = [
  { name: "Clintarista “Re” Kenebrew", role: "Board Chair", org: "VP HR, Bureau Veritas", photo: peopleImages.re, linkedin: "https://www.linkedin.com/in/re-kenebrew-57528317" },
  { name: "Loretta Williams Gurnell", role: "Founder", org: "Workforce, Nonprofit & Business Strategist, Consultant and Community Builder", photo: peopleImages.loretta, linkedin: "https://www.linkedin.com/in/loretta-williams-gurnell-b-s-m-ed-a6811535" },
  { name: "Sravani “Srav” Gullapelli, Ph.D.", role: "Board Leader", org: "Global Technology Manager, Shell", photo: peopleImages.srav, linkedin: "https://www.linkedin.com/in/sravanigullapalli" },
  { name: "Steve Rader", role: "Board Leader", org: "Former NASA Leader of Open Innovation", photo: peopleImages.steve, linkedin: "https://www.linkedin.com/in/steverader" },
  { name: "Ashley Steele", role: "Board Leader", org: "Strategic Partnerships & Operations Executive", photo: peopleImages.ashleySteele, linkedin: "https://www.linkedin.com/in/ashleythomas221" },
  {
    name: "Sherilyn Williams-Stroud, Ph.D., PG",
    role: "Board Leader",
    org: "Director, Berg-Hughes Center, Texas A&M, and Professor and holder of the Dan A. Hughes ’51 Chair in Geosciences",
    photo: peopleImages.sherilyn,
    linkedin: "https://www.linkedin.com/in/sherilynwilliamsstroud",
  },
];

export const advisors: Person[] = [
  { name: "Marilyn S. Sims", role: "Shareholder, Weycer, Kaplan, Pulaski & Zuber, P.C." },
  { name: "Diana Urelius", role: "Director, Trade & Customs, KPMG" },
  { name: "Terry Stringer", role: "President, GBHER" },
];

export const boardRecruiting =
  "Our board is a team of diverse professionals serving as governance and fiduciary leaders: raising capital to sustain SGSF’s mission and vision, and guiding strategic planning by sharing their circle of influence, time, talent, treasure and financial giving. Interested in serving? Email a cover letter and your latest résumé to the nominating committee.";

const logo = (file: string, width: number, height: number, name: string) => ({
  src: `/images/partners/${file}.jpg`,
  width,
  height,
  alt: `${name} logo`,
});

/** "2024 Sponsors" from the old Sponsor page. */
export const sponsors: Partner[] = [
  { name: "Flowserve Cares", logo: logo("flowserve-cares", 415, 394, "Flowserve Cares") },
  { name: "Halliburton Charitable Foundation", logo: logo("halliburton-foundation", 650, 158, "Halliburton Charitable Foundation") },
  { name: "Microsoft", logo: logo("microsoft", 617, 177, "Microsoft") },
  { name: "HomeBank", logo: logo("homebank", 516, 156, "HomeBank") },
  { name: "Chick-fil-A", logo: logo("chick-fil-a", 101, 138, "Chick-fil-A") },
  { name: "Civitas", logo: logo("civitas", 800, 242, "Civitas") },
  { name: "The Bill & Helen Crowder Foundation", logo: logo("bill-and-helen-crowder-foundation", 920, 266, "The Bill & Helen Crowder Foundation") },
  { name: "The Gessner Foundation", logo: logo("gessner-foundation", 982, 141, "The Gessner Foundation") },
  { name: "CenterPoint Energy Foundation", logo: logo("centerpoint-energy-foundation", 617, 330, "CenterPoint Energy Foundation"), logoScale: 1.3 },
  { name: "D’Juanna Hasberry", logo: logo("djuanna-hasberry", 847, 147, "D’Juanna Hasberry") },
  { name: "Chevron Phillips Chemical", logo: logo("chevron-phillips-chemical", 807, 470, "Chevron Phillips Chemical") },
  { name: "ExxonMobil Foundation", logo: logo("exxonmobil-foundation", 225, 73, "ExxonMobil Foundation") },
  { name: "Topsoe", logo: logo("topsoe", 323, 79, "Topsoe"), logoScale: 0.8 },
  { name: "CITGO", logo: logo("citgo", 454, 489, "CITGO") },
  { name: "Comcast", logo: logo("comcast", 642, 258, "Comcast") },
  { name: "Comerica", logo: logo("comerica", 982, 371, "Comerica") },
  { name: "Syzygy", logo: logo("syzygy", 343, 436, "Syzygy") },
  { name: "Technip Energies", logo: logo("technip-energies", 917, 478, "Technip Energies") },
  { name: "Texas First Bank", logo: logo("texas-first-bank", 599, 128, "Texas First Bank") },
  { name: "TC Energy", logo: logo("tc-energy", 734, 214, "TC Energy") },
  { name: "Houston Methodist", logo: logo("houston-methodist-navy", 1218, 448, "Houston Methodist") },
];

const school = (file: string, width: number, height: number, name: string): Partner => ({
  name,
  logo: { src: `/images/schools/${file}.jpg`, width, height, alt: `${name} logo` },
});

/** School & university affiliates, cut from SGSF's single logo sheet. Three
 *  logos carry no readable school name; SGSF to confirm which schools they are. */
export const schoolAffiliates: Partner[] = [
  school("houston-community-college", 118, 75, "Houston Community College"),
  school("san-jacinto-college", 339, 654, "San Jacinto College"),
  school("university-of-houston-clear-lake", 150, 106, "University of Houston–Clear Lake"),
  school("university-of-st-thomas", 134, 123, "University of St. Thomas"),
  school("brazoswood-high-school", 103, 98, "Brazoswood High School"),
  school("clements-high-school", 303, 296, "Clements High School"),
  school("fort-bend-christian-academy", 158, 158, "Fort Bend Christian Academy"),
  school("glenda-dawson-high-school", 204, 232, "Glenda Dawson High School"),
  school("hightower-high-school", 267, 183, "Hightower High School"),
  school("north-shore-middle-school", 439, 466, "North Shore Middle School"),
  school("seabrook-intermediate", 276, 224, "Seabrook Intermediate"),
  school("young-womens-college-preparatory-academy", 392, 440, "Young Women’s College Preparatory Academy"),
  school("kipp-journey-collegiate", 339, 93, "KIPP Journey Collegiate"),
  school("abeka-academy", 121, 82, "Abeka Academy"),
  school("bondy-intermediate", 81, 82, "Elmer G. Bondy Intermediate"),
  school("cobb-cougars", 84, 82, "Cobb Cougars"),
  school("frank-black-middle-school", 118, 52, "Frank Black Middle School"),
  school("harmony-public-schools", 116, 52, "Harmony Public Schools"),
  school("kipp-east-end-high-school", 116, 52, "KIPP East End High School"),
  school("kipp-texas-houston", 79, 80, "KIPP Texas Public Schools – Houston"),
  school("kipp-mosaic", 116, 80, "KIPP Mosaic"),
  school("lamar-texans", 79, 80, "Lamar Texans"),
  school("nrjhs-longhorns", 131, 78, "NRJHS Longhorns"),
  school("mcnair", 122, 78, "McNair"),
  school("north-houston-early-college-high-school", 78, 78, "North Houston Early College High School"),
  school("olle-middle-school", 280, 194, "Olle Middle School"),
  school("school-green-m", 78, 79, "School affiliate (green M)"),
  school("school-sh-spartans", 77, 79, "School affiliate (SH Spartans)"),
  school("school-chief", 67, 79, "School affiliate"),
  school("texas-southern-university", 73, 72, "Texas Southern University"),
  school("tomball-memorial-high-school", 73, 72, "Tomball Memorial High School"),
  school("university-of-houston-downtown", 124, 72, "University of Houston–Downtown"),
  school("university-of-houston", 81, 70, "University of Houston"),
];

export const affiliatesQuote = { text: "Alone we can do so little; together we can do so much.", author: "Helen Keller" };

export const partnersIntro = [
  "At SUPERGirls SHINE Foundation (SGSF), we believe the future of the STEM workforce depends on bold, aligned, collaborative partnerships that unlock opportunity for the next generation of rising leadHERs. Our partners are more than supporters: they are co-architects of a talent pipeline that expands access, accelerates economic mobility and strengthens the innovation capacity of our region.",
];

export const partnerReasons = [
  { title: "Develop workforce-ready STEM talent", body: "Through mentorships, internships, scholarships and entrepreneurship labs, partners join us in equipping underserved girls and young women with the real-world skills industry demands." },
  { title: "Strengthen future workforce", body: "Partners enable SGSF to align programming with the rapidly changing needs of the energy, technology, healthcare, aviation and sustainability sectors." },
  { title: "Advance economic mobility", body: "Their support gives our rising leadHERs access to paid career experiences, certifications, scholarships and pathways that elevate earning potential." },
  { title: "Fuel innovation and competitiveness", body: "Partners build a diverse, prepared and ambitious STEM talent pool, improving retention, broadening perspectives and expanding the leadership pipeline." },
];

/** The latest IMPACT Report, shown on /impact#report. To publish a newer one,
 *  put the PDF in public/reports/ and a page-1 image in public/images/photos/. */
export const latestImpactReport = {
  title: "Fall 2025 KIPP Jumping Into STEM Workforce BOOTCAMP IMPACT Report",
  pdf: "/reports/sgsf-impact-report-2025-fall-kipp-bootcamp.pdf",
  pdfSize: "3.4 MB",
  cover: {
    src: "/images/photos/impact-report-2025-fall-cover.jpg",
    width: 900,
    height: 1273,
    alt: "First page of the Fall 2025 KIPP Jumping Into STEM Workforce BOOTCAMP IMPACT Report, with participant statistics, bootcamp benefits and event photos",
  },
};
