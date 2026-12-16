import { photos } from "./images";
import { site } from "./site";
import type { Program } from "./types";

// Copy migrated from the Wix site (mentor-membership-program, internships,
// superlady-network), lightly edited for typos.

export const programs: Program[] = [
  {
    slug: "mentor-membership",
    featured: true,
    name: "#SUPERGirls in STEM Mentorship Program",
    audience: "Girls ages 10–17",
    summary:
      "A 10-month journey, September through June, that matches each SUPERGirl with an industry leader mentor and a community of like-minded girls.",
    image: photos.groupStartHere,
    intro: [
      "Participation in SGSF is a 10-month journey that begins with you. From September through June, SUPERGirls build skills, confidence and community alongside women leading in STEM.",
    ],
    highlightsTitle: "From September to June, SUPERGirls…",
    highlights: [
      "Are matched with an industry leader mentor",
      "Take part in skill-building sessions with high-level leaders in the industry",
      "Attend at least one industry networking event or skills workshop",
      "Gain access to STEM-related certifications",
      "Build community and friendships with like-minded girls",
      "Learn how to show up and be present in professional meetings, workshops and networking events",
      "Engage with and learn from startup and business-owner leaders",
    ],
    benefits: {
      title: "Benefits & perks",
      items: [
        "High school participants with at least 85% engagement qualify for a project-based internship placement or job shadow, scholarship opportunities, and industry conferences and seminars.",
        "Middle school 8th-grade participants are spotlighted during a STEM Signing Day among family, friends, peers and the community.",
        "SUPERGirls build and sharpen critical-thinking and problem-solving skills.",
        "SUPERGirls gain an understanding of STEM college and career options.",
        "SUPERGirls gain a lifetime community and mentor(s), and learn to advocate for themselves and others.",
        "SUPERGirls receive discounts on year-long program events and complimentary tickets to major sponsored events.",
        "Parents get connected to SGSF’s Parent Connection Team.",
      ],
    },
    cta: { label: "Apply to join", href: "/get-involved#join" },
  },
  {
    slug: "collegiate-ambassadors",
    name: "Collegiate Ambassador Program (CAPs)",
    audience: "College & post-bacc students",
    summary:
      "A network for college and post-bacc rising professionals seeking community, careers and access to industry mentors and C-suite networks.",
    image: photos.internPanel,
    intro: [
      "A network for college and post-bacc rising professionals seeking community, careers, and access to industry experts, mentors and C-suite networks in STEM, innovation and leadership.",
    ],
    highlightsTitle: "Collegiate Ambassadors…",
    highlights: [
      "Connect through meetups to build community",
      "Gain access to industry C-suite leaders and allies",
      "Mentor future leadHERs in STEM",
      "Co-lead Fireside Chats with SUPERGirls, sharing their college culture and experiences",
      "Can host a SUPERGirl campus visit, such as a STEM symposium, a classroom or lab visit, or a community service project",
      "Volunteer at program events, and so much more",
    ],
    benefits: {
      title: "Advantages of SGSF",
      items: [
        "Qualify to apply for a continuation scholarship",
        "Qualify to apply for an exclusive industry internship",
        "Qualify to be matched with an industry mentor",
        "Gain a network and community that will support you as you advance personally and professionally",
      ],
    },
    cta: { label: "Apply as an ambassador", href: "/get-involved#join" },
  },
  {
    slug: "internships",
    featured: true,
    name: "Project-Based Internships",
    audience: "College & graduate students",
    summary:
      "Hands-on, project-based internships for college and graduate students building toward a leadership career. Applications are accepted year-round.",
    image: photos.internPresenting,
    intro: [
      "Are you a current college or graduate-level student looking to gain valuable hands-on skills and experience that will position you as a leader in your chosen career track? See if SGSF is a great fit for reaching your goals.",
      "Applications are accepted year-round.",
    ],
    highlightsTitle: "Example degrees",
    highlights: [
      "Communication Design",
      "Communication / Radio / TV",
      "Health Science",
      "Computer Information Systems",
      "Human Resources",
      "MBA",
      "Economics",
    ],
    cta: { label: "Apply for an internship", href: "/get-involved#join" },
  },
  {
    slug: "global-pen-pal",
    featured: true,
    name: "Global Pen Pal Program",
    audience: "New program",
    summary: "SGSF’s newest program. Full details are coming soon.",
    image: photos.studentsListening,
    intro: [
      "The Global Pen Pal Program is the newest addition to SGSF’s programs. Full program details are coming soon.",
      "Interested in taking part, or in bringing the program to your school or organization? Connect with us and we’ll follow up as soon as details are available.",
    ],
    cta: { label: "Connect with us", href: site.connectUrl },
  },
  {
    slug: "superlady-network",
    name: "SUPERLady NetWORK",
    audience: "Women leaders & male champions",
    summary:
      "A community of leaders, thinkers, doers and allies who support SGSF through sponsorships, mentorships and internships, and gather each year for the SUPERLady Soirée.",
    image: photos.awardRecipients,
    intro: [
      "The SUPERLady NetWORK, formerly SUPERLady LIVE MOVEMENT, is a community of leaders, thinkers, doers and allies committed to creating change, leading spaces and transforming community through #breakingbarriers and #closinggaps while building bridges, benefiting SUPERGirls SHINE Foundation.",
      "Since 2013, women and male champions have gathered for trainings, support and resources to build businesses and programs, author books and form collaborations. To date, more than 106 women and 23 male champions have made a great impact on the work of SGSF.",
      "Our signature program event and fundraiser, the SUPERLady Soirée, celebrates area and national leadHERs for how they lead and serve others well. Proceeds provide operational and programming support for STEM activities, certifications, mentorships, scholarships and internships for underserved SUPERGirls and rising leadHERs in STEM.",
    ],
    highlightsTitle: "A SUPERLady is a…",
    highlights: [
      "Executive leadHER",
      "Mentor",
      "Sponsor",
      "Internship sponsor",
      "Creator of opportunities for business, program expansion, certifications and investment",
    ],
    cta: { label: "Nominate or sponsor", href: "/get-involved#sponsor" },
  },
];

export const featuredPrograms = programs.filter((p) => p.featured);
export const otherPrograms = programs.filter((p) => !p.featured);

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
