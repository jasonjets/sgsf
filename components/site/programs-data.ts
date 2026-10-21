import { Award, Briefcase, GraduationCap, Handshake, Rocket } from "lucide-react";

type L = { en: string; es: string };

export interface ProgramInfo {
  id: string;
  name: L;
  icon: React.ComponentType<{ className?: string }>;
  who: L;
  short: L;
  long: L;
  points: L[];
  cta: L;
}

export const PROGRAMS: ProgramInfo[] = [
  {
    id: "mentorship",
    name: { en: "40/40 Mentorship", es: "Mentoría 40/40" },
    icon: Handshake,
    who: { en: "Grades 8–12", es: "Grados 8–12" },
    short: {
      en: "A year with an industry leader in her corner — skills, networks and the confidence to say “I belong in STEM.”",
      es: "Un año con una líder de la industria a su lado: habilidades, contactos y la confianza para decir “yo pertenezco en STEM”.",
    },
    long: {
      en: "Our flagship program matches girls with high-level industry leaders for about ten months of skill-building and networking. Mentors are screened, background-checked and trained before they're matched, and every conversation happens on our secure portal.",
      es: "Nuestro programa insignia une a las niñas con líderes de alto nivel de la industria durante unos diez meses de desarrollo de habilidades y networking. Los mentores son evaluados, verificados y capacitados antes de asignarles una mentoreada, y cada conversación ocurre en nuestro portal seguro.",
    },
    points: [
      { en: "One-to-one industry mentor", es: "Mentora o mentor individual de la industria" },
      { en: "Weekly check-ins by text or email", es: "Seguimiento semanal por mensaje de texto o correo" },
      { en: "Career exposure and site visits", es: "Exposición a carreras y visitas a empresas" },
    ],
    cta: { en: "Enroll for 2026–27", es: "Inscribirse para 2026–27" },
  },
  {
    id: "impact",
    name: { en: "IMPACT", es: "IMPACT" },
    icon: Rocket,
    who: { en: "Middle school · sponsored by Microsoft", es: "Secundaria · patrocinado por Microsoft" },
    short: {
      en: "Hands-on computing and STEM experiences that spark curiosity early — before girls decide what they're “not good at.”",
      es: "Experiencias prácticas de computación y STEM que despiertan la curiosidad temprano, antes de que decidan para qué “no son buenas”.",
    },
    long: {
      en: "IMPACT brings younger girls into STEM through workshops, coding, robotics and STEM Saturdays, with the long-standing support of Microsoft.",
      es: "IMPACT acerca a las niñas más jóvenes a STEM con talleres, programación, robótica y los STEM Saturdays, con el apoyo continuo de Microsoft.",
    },
    points: [
      { en: "Coding and robotics workshops", es: "Talleres de programación y robótica" },
      { en: "STEM Saturdays across Houston", es: "STEM Saturdays en todo Houston" },
      { en: "Family STEM nights", es: "Noches familiares de STEM" },
    ],
    cta: { en: "Join IMPACT", es: "Unirse a IMPACT" },
  },
  {
    id: "ambassadors",
    name: { en: "Collegiate Ambassadors", es: "Embajadoras Universitarias" },
    icon: GraduationCap,
    who: { en: "College students & recent grads", es: "Universitarias y recién graduadas" },
    short: {
      en: "A network for SHINE alumnae and college women in STEM: community, career support and access to industry experts.",
      es: "Una red para exalumnas de SHINE y universitarias en STEM: comunidad, apoyo profesional y acceso a expertos de la industria.",
    },
    long: {
      en: "Ambassadors stay connected after high school, mentor younger girls, and get access to mentors, internships and industry experts as they build their careers.",
      es: "Las embajadoras siguen conectadas después de la preparatoria, guían a niñas más jóvenes y acceden a mentores, pasantías y expertos mientras construyen su carrera.",
    },
    points: [
      { en: "Peer community across Texas campuses", es: "Comunidad entre universidades de Texas" },
      { en: "Industry mentors and expert sessions", es: "Mentores de la industria y sesiones con expertos" },
      { en: "Give back as a role model", es: "Retribuir como modelo a seguir" },
    ],
    cta: { en: "Become an ambassador", es: "Ser embajadora" },
  },
  {
    id: "scholarships",
    name: { en: "SHINE Scholarships", es: "Becas SHINE" },
    icon: Award,
    who: { en: "Graduating seniors & ambassadors", es: "Graduadas de preparatoria y embajadoras" },
    short: {
      en: "Up to $10,000 a year to close the financial gaps between our girls and their STEM degrees.",
      es: "Hasta $10,000 al año para cerrar la brecha económica entre nuestras niñas y sus títulos en STEM.",
    },
    long: {
      en: "Each year SGSF awards graduating high school seniors and collegiate ambassadors up to $10,000 toward college. Applications, essays and recommendations are all handled in the SHINE portal.",
      es: "Cada año SGSF otorga hasta $10,000 a graduadas de preparatoria y embajadoras universitarias para sus estudios. Las solicitudes, ensayos y recomendaciones se manejan en el portal SHINE.",
    },
    points: [
      { en: "Apply online, save and return anytime", es: "Solicita en línea, guarda y regresa cuando quieras" },
      { en: "Your mentor can recommend you", es: "Tu mentora puede recomendarte" },
      { en: "Deadline reminders by text", es: "Recordatorios de fecha límite por texto" },
    ],
    cta: { en: "Start an application", es: "Comenzar solicitud" },
  },
  {
    id: "internships",
    name: { en: "Internships", es: "Pasantías" },
    icon: Briefcase,
    who: { en: "College students & recent grads", es: "Universitarias y recién graduadas" },
    short: {
      en: "Real work experience with Houston STEM employers — the step that turns interest into a career.",
      es: "Experiencia laboral real con empleadores de STEM en Houston: el paso que convierte el interés en una carrera.",
    },
    long: {
      en: "SGSF connects college students and recent graduates with internship opportunities through our partner and mentor network.",
      es: "SGSF conecta a universitarias y recién graduadas con oportunidades de pasantía a través de nuestra red de aliados y mentores.",
    },
    points: [
      { en: "Opportunities posted in the portal", es: "Oportunidades publicadas en el portal" },
      { en: "Resume and interview prep with mentors", es: "Preparación de currículum y entrevistas con mentores" },
      { en: "Employer partners across energy, health and tech", es: "Empresas aliadas en energía, salud y tecnología" },
    ],
    cta: { en: "See opportunities", es: "Ver oportunidades" },
  },
];
