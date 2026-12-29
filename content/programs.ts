import { photos } from "./images";
import { site } from "./site";
import type { Program } from "./types";

// Copy migrated from the Wix site (mentor-membership-program, internships),
// lightly edited for typos.

export const programs: Program[] = [
  {
    slug: "mentor-membership",
    featured: true,
    name: "#SUPERGirlsInSTEM Mentorship Program",
    audience: "8th – 12th grade girls",
    summary:
      "A 10-month journey, September to June, matching each SUPERGirl with an industry leader mentor and community of like-minded peers, where they are guided to level up in STEM skills and beyond!",
    image: photos.groupStartHere,
    intro: [],
    highlightsTitle: "SUPERGirls…",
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
        "Parents get connected to SGSF’s Parent Connection Team (PCT), resources, and supportive community.",
      ],
    },
    cta: { label: "Apply to join", href: "/get-involved#join" },
  },
  {
    slug: "internships",
    featured: true,
    name: "Project-Based Internship Program",
    audience: "College & graduate students",
    summary:
      "Hands-on, project-based internships for college and graduate students, building confidence towards connections, networks, and leadership career skills. Applications are accepted year-round.",
    image: photos.internPresenting,
    intro: [
      "Are you a current college or graduate-level student looking to gain valuable hands-on skills and experience that will position you as a leader in your chosen career track? See if SGSF is a great fit for reaching your goals, and you are a good fit to build skills with SGSF.",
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
    videos: {
      eyebrow: "Intern stories",
      title: "Hear from our interns",
      lead: "SGSF interns share their experience: the projects they led, the skills they built, and where it took them.",
      // youtubeId is the part after youtu.be/ or watch?v= in the YouTube link.
      items: [
        { title: "The IMPACT of SGSF’s Project-Based Internship Programming with Hailey Nguyen", caption: "Hailey Nguyen", youtubeId: "6KV9HhARG64", poster: photos.internEventTeam },
        { title: "The IMPACT of SGSF’s Project-Based Internship Programming with Mariah Castillo", caption: "Mariah Castillo", youtubeId: "BDSCSFlphG8", poster: photos.internPanel },
      ],
    },
  },
  {
    slug: "global-pen-pal",
    featured: true,
    name: "SGSF Global STEM Pal Program",
    audience: "New program · Open to all students",
    summary:
      "The SUPERGirls SHINE Foundation’s Global STEM Pal Program connects students domestically and internationally through STEM education, cultural exchange, and meaningful collaboration.",
    image: photos.penPalEffectiveCommunication,
    intro: [
      "Through these experiences, students are empowered to think beyond their communities, embrace cultural diversity, and become the next generation of globally minded STEM leaders.",
      "Interested in taking part, or in bringing the program to your school or organization? Connect with us and we’ll follow up.",
    ],
    highlightsTitle: "By connecting students across the United States and Kenya, the program creates opportunities to:",
    highlights: [
      "Inspire STEM education domestically and globally.",
      "Build meaningful relationships and strengthen communities.",
      "Expand cultural awareness beyond borders.",
      "Engage in collaborative STEM projects, activities, and educational camps.",
      "Develop global leadership skills and broaden perspectives.",
    ],
    cta: { label: "Connect with us", href: site.connectUrl },
    donateUrl: "https://www.zeffy.com/en-US/donation-form/global-stem-pal-program",
  },
];

export const featuredPrograms = programs.filter((p) => p.featured);
export const otherPrograms = programs.filter((p) => !p.featured);

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
