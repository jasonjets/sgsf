// Fixed "today" for the demo so every chart and relative date is stable.
export const DEMO_NOW = new Date("2026-10-20T15:00:00Z");

export const DAY = 86_400_000;
export const WEEK = 7 * DAY;

export const daysAgo = (n: number) => new Date(DEMO_NOW.getTime() - n * DAY);
export const daysFromNow = (n: number) => new Date(DEMO_NOW.getTime() + n * DAY);

/** Monday 00:00 UTC of the week containing d. */
export function startOfWeekUTC(d: Date) {
  const day = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day));
}

export const FIRST_NAMES = [
  "Aaliyah", "Amara", "Brianna", "Camila", "Destiny", "Imani", "Jasmine", "Kiara", "Leilani", "Maya",
  "Nia", "Priya", "Sofia", "Valeria", "Zoe", "Ximena", "Ananya", "Grace", "Mia", "Jada",
  "Ayanna", "Lucía", "Daniela", "Fatima", "Hana", "Kennedy", "Madison", "Naomi", "Olivia", "Riley",
  "Sanaa", "Tiana", "Yasmin", "Zuri", "Adaeze", "Chioma", "Esperanza", "Gabriela", "Isabela", "Keisha",
  "Mariana", "Nadia", "Paris", "Renée", "Simone", "Taylor", "Trinity", "Victoria", "Aisha", "Bianca",
  "Brooklyn", "Ciara", "Elena", "Faith", "Harmony", "Jordan", "Laila", "Mackenzie", "Nevaeh", "Serenity",
] as const;

export const ADULT_FIRST_NAMES = [
  "Angela", "Monique", "Tanya", "Rosa", "Kimberly", "LaToya", "Maria", "Denise", "Carmen", "Patricia",
  "Michelle", "Yolanda", "Sandra", "Ngozi", "Linh", "Anita", "Marcus", "Darnell", "Carlos", "James",
  "Andre", "Luis", "Kevin", "Ravi", "Terrence", "Rachel", "Erica", "Brandon", "Jennifer", "Alicia",
  "Danielle", "Courtney", "Stephanie", "Vanessa", "Tiffany", "Gloria", "Robert", "Victor", "Omar", "Lauren",
] as const;

export const LAST_NAMES = [
  "Johnson", "Williams", "Nguyen", "Garcia", "Okafor", "Patel", "Martinez", "Brown", "Davis", "Hernandez",
  "Jackson", "Lopez", "Thompson", "Adeyemi", "Rodriguez", "Washington", "Tran", "Moore", "Harris", "Robinson",
  "Clark", "Lewis", "Walker", "Hall", "Allen", "Young", "King", "Wright", "Scott", "Green",
  "Baker", "Adams", "Nelson", "Carter", "Mitchell", "Perez", "Roberts", "Turner", "Phillips", "Campbell",
  "Ramirez", "Flores", "Reyes", "Mensah", "Owusu", "Ali", "Khan", "Chen", "Kim", "Ortiz",
] as const;

export const HIGH_SCHOOLS = [
  "Jack Yates HS", "Westside HS", "Lamar HS", "DeBakey HS for Health Professions", "Carnegie Vanguard HS",
  "Energy Institute HS", "Furr HS", "Sterling HS", "Worthing HS", "Madison HS", "Heights HS", "Chavez HS",
] as const;

export const MIDDLE_SCHOOLS = [
  "Lanier MS", "Fondren MS", "Attucks MS", "Hartman MS", "Ryan MS", "Pershing MS", "Thomas MS",
] as const;

export const INTERESTS = [
  "Engineering", "Computer Science", "Medicine", "Robotics", "Data Science", "Environmental Science",
  "Chemistry", "Aerospace", "Energy", "Cybersecurity", "Biotech", "Mathematics",
] as const;

// Fictional employers so the demo never implies real partnerships.
export const MENTOR_COMPANIES = [
  "Gulf Coast Energy", "Bayou City Robotics", "Lone Star Health", "Clear Lake Aerospace", "Third Ward Tech Labs",
  "Houston Data Collective", "Ship Channel Chemicals", "Space City Software", "Galveston Bay Biotech",
  "Energy Corridor Partners", "Medical Center Research Institute", "Buffalo Bayou Analytics",
] as const;

export const MENTOR_ROLES: readonly (readonly [string, string])[] = [
  ["Senior Process Engineer", "Engineering"],
  ["Software Engineer", "Computer Science"],
  ["Data Scientist", "Data Science"],
  ["Reservoir Engineer", "Energy"],
  ["Flight Controller", "Aerospace"],
  ["Cybersecurity Analyst", "Cybersecurity"],
  ["Biomedical Researcher", "Biotech"],
  ["Robotics Engineer", "Robotics"],
  ["Chemical Engineer", "Chemistry"],
  ["Physician", "Medicine"],
  ["Environmental Scientist", "Environmental Science"],
  ["Quantitative Analyst", "Mathematics"],
] as const;

export const TRAINING_MODULES = [
  "Youth safety & mandated reporting",
  "Mentoring roles & boundaries",
  "Culturally responsive mentoring",
  "STEM career conversations",
  "Using the SHINE portal",
] as const;

export const CHECKIN_NOTES = [
  "Robotics club starts next week!",
  "Struggling a bit with algebra but my tutor is helping.",
  "Got an A on my chemistry lab report 🎉",
  "Busy with volleyball this week.",
  "Can we talk about summer internships?",
  "I finished the Python course module.",
  "Feeling stressed about finals.",
  "Loved the STEM Saturday event!",
  "I want to apply for the scholarship.",
  "My mentor helped me with my resume.",
  "Started a science fair project on solar panels.",
  "Not much new, all good.",
] as const;
