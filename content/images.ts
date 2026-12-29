import type { Img } from "./types";

// Every photo on the site, with alt text. Sizes are the files in /public/images.

const img = (src: string, width: number, height: number, alt: string): Img => ({
  src: `/images/${src}`,
  width,
  height,
  alt,
});

export const photos = {
  groupBannerSteps: img("photos/group-banner-steps.jpg", 2000, 1350, "SUPERGirls and mentors in matching shirts holding a SUPERGirls banner on the steps of a historic building"),
  groupStartHere: img("photos/group-start-here.jpg", 2000, 1124, "A large group of SUPERGirls, mentors and SGSF founder Loretta Williams Gurnell posing in front of a “Start Here” backdrop"),
  studentsListening: img("photos/students-listening.jpg", 2000, 1333, "Students listening closely during an SGSF session"),
  awardRecipients: img("photos/award-recipients.jpg", 2000, 1333, "Four women holding awards at an SGSF event"),
  founderSpeaking: img("photos/founder-speaking.jpg", 2000, 1333, "SGSF founder Loretta Williams Gurnell speaking into a microphone in front of an SGSF banner"),
  eventHandsRaised: img("photos/event-hands-raised.jpg", 1536, 1024, "A room full of girls in teal shirts raising their hands during an SGSF event"),
  demoDay2021: img("photos/demo-day-2021.jpg", 2000, 1333, "A smiling SUPERGirl in an orange flight suit holding a certificate at SGSF Demo Day 2021"),
  inductionCeremony: img("photos/induction-ceremony.jpg", 1600, 1066, "SGSF founder speaking at a podium beside a “Member Induction Ceremony — Welcome” screen"),
  leadhersTea: img("photos/leadhers-tea.jpg", 1875, 2500, "Guests greeting each other at the Ladies & Girls leadHERs Tea"),
  microsoftThankYou: img("photos/microsoft-thank-you.jpg", 990, 744, "SGSF founder and a Microsoft representative holding a “Thank you! Microsoft” sign"),
  groupPinkShirts: img("photos/group-pink-shirts.jpg", 2000, 1125, "SUPERGirls and supporters in pink shirts posing together on stage"),
  sgsfLetters: img("photos/sgsf-letters.jpg", 1024, 756, "Large illuminated S G S F marquee letters"),
  balloonBackdrop: img("photos/balloon-backdrop.jpg", 1600, 1067, "A SUPERGirls Foundation backdrop framed by green and gold balloons"),
  internPresenting: img("photos/intern-presenting.jpg", 1365, 2048, "An SGSF intern presenting beside an SGSF banner"),
  internPanel: img("photos/intern-panel.jpg", 2000, 1333, "Two young women speaking on a panel at an SGSF event"),
  internEventTeam: img("photos/intern-event-team.jpg", 2000, 1333, "SGSF interns and volunteers working together at an event check-in"),
  volunteerPhotographing: img("photos/volunteer-photographing-experiment.jpg", 2000, 1333, "An SGSF volunteer photographing SUPERGirls’ colorful science experiments with her phone"),
  penPalEffectiveCommunication: img("photos/pen-pal-effective-communication.jpg", 2000, 1333, "SUPERGirls writing at tables beneath a screen that reads “Effective Communication”"),
  ichhaTeaching: img("photos/ichha-teaching-ion-stairs.jpg", 2000, 1333, "Ichha raising her hand as she teaches SUPERGirls with laptops on the stairs of the Ion"),
  scholarshipCheck: img("photos/scholarship-check.jpg", 2000, 1125, "SGSF presenting a SUPERGirl Scholarship check to a smiling scholarship recipient"),
  internEventSetup: img("photos/intern-event-setup.jpg", 2000, 1334, "An SGSF volunteer setting up materials before an event"),
};

export const newsImages = {
  turns9: img("news/sgsf-turns-9.jpg", 1600, 1066, "SGSF founder with two guests shaking hands at the SGSF ninth-anniversary celebration"),
  kiik: img("news/kiik-network.jpg", 1600, 1066, "Two women embracing at a Kiik Network community event"),
  openHouse: img("news/open-house-25.jpg", 1600, 1066, "SGSF founder in conversation with a guest at Open House ’25"),
};

export const galleryImages = {
  familyStemDay: img("gallery/family-stem-day-23.jpg", 2000, 1333, "Families and students seated on amphitheater steps at Family STEM Day ’23"),
  syzygy: img("gallery/syzygy-plasmonics.jpg", 2000, 1333, "The Syzygy Plasmonics reactor evolution display case"),
  texasAm: img("gallery/texas-am-visit.jpg", 2000, 1333, "SUPERGirls and chaperones gathered beside a tour bus on the Texas A&M college visit"),
  tea: img("gallery/ladies-girls-tea.jpg", 2000, 1333, "Women and girls in dresses posing together on stage at the Ladies & Girls Tea"),
};

export const flyerImages = {
  leadhershipSeries2027: img("flyers/leadhership-series-2027.jpg", 1092, 1440, "Flyer: leadHERship Series, Uncover the leadHER in you. January 26, April 27, June 29 and October 26, 6:30 to 8:15 p.m., open to the public"),
  retreat2027: img("flyers/citywide-leadhership-retreat-2027.jpg", 1600, 2070, "Flyer: You’re invited to the Citywide leadHERship Retreat, January 23, 2027, 9 a.m. to 3 p.m., check-in and photos at 8 a.m., invitation only"),
};

export const peopleImages = {
  loretta: img("people/loretta-williams-gurnell.jpg", 800, 800, "Portrait of Loretta Williams Gurnell"),
  re: img("people/re-kenebrew.jpg", 400, 400, "Portrait of Clintarista “Re” Kenebrew"),
  srav: img("people/srav-gullapelli.jpg", 800, 800, "Portrait of Sravani “Srav” Gullapelli"),
  stacy: img("people/stacy-canady.jpg", 614, 614, "Portrait of Stacy Canady"),
  eden: img("people/eden-betts.jpg", 800, 800, "Portrait of Eden Betts"),
  steve: img("people/steve-rader.jpg", 800, 800, "Portrait of Steve Rader"),
  ashleySteele: img("people/ashley-steele.jpg", 800, 800, "Portrait of Ashley Steele"),
  sherilyn: img("people/sherilyn-williams-stroud.jpg", 800, 800, "Portrait of Sherilyn Williams-Stroud"),
};
