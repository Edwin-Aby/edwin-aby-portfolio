export type ExperienceGroupName = "Creative & Media Experience" | "Internships & Professional Experience" | "Leadership & Organisations" | "MUN & Extracurricular Experience" | "Campus Involvement";
export type ExperienceField = "Professional" | "Media" | "Leadership";
export type ExperienceItem = {
  id: string;
  organization: string;
  role: string;
  field: ExperienceField;
  group: ExperienceGroupName;
  engagement?: "Internship" | "Student role" | "Student leadership" | "Media assignment";
  dateDisplay?: string;
  sortKey?: number;
  description?: string;
  skills?: string[];
};

// Years are shown only when stated in Edwin's supplied profile/CV notes.
export const experience: ExperienceItem[] = [
  { id: "tedxrset", organization: "TEDxRSET", role: "Media & Design Lead", field: "Leadership", group: "Leadership & Organisations", engagement: "Student leadership", dateDisplay: "Nov 2026 – Present", sortKey: 202611, skills: ["Media", "Graphic design", "Leadership"] },
  { id: "sket-intern", organization: "Students of Kerala Educational Trust", role: "Social Media & Content Creation Intern", field: "Professional", group: "Internships & Professional Experience", engagement: "Internship", dateDisplay: "Jun 2026 – Present", sortKey: 202606, skills: ["Social media", "Content creation"] },
  { id: "overdrive", organization: "FKDC - Team Overdrive Racing, RSET", role: "Documentation & Marketing", field: "Media", group: "Campus Involvement", engagement: "Student role", dateDisplay: "Jan 2026 – Dec 2026", sortKey: 202601, skills: ["Documentation", "Marketing"] },
  { id: "gensys", organization: "Gensys Club", role: "Media Co-Lead", field: "Leadership", group: "Leadership & Organisations", engagement: "Student leadership", dateDisplay: "Jun 2026 – Present", sortKey: 202606, skills: ["Media", "Leadership"] },
  { id: "voicehunt", organization: "VoiceHunt 2026", role: "Media & Design Coordinator", field: "Media", group: "Creative & Media Experience", engagement: "Student role", dateDisplay: "Dec 2025 – Mar 2026", sortKey: 202512, skills: ["Media", "Graphic design"] },
  { id: "rset-media-lead", organization: "RSET Media Team", role: "2nd Year Lead", field: "Leadership", group: "Creative & Media Experience", engagement: "Student leadership", dateDisplay: "Jul 2026 – Present", sortKey: 202607, skills: ["Photography", "Leadership"] },
  { id: "rset-media-photographer", organization: "RSET Media Team", role: "Photographer", field: "Media", group: "Creative & Media Experience", engagement: "Student role", dateDisplay: "Oct 2025 – Present", sortKey: 202510, skills: ["Photography"] },
  { id: "uplivo", organization: "Uplivo.org", role: "Visual Content Creator", field: "Media", group: "Creative & Media Experience", dateDisplay: "Jun 2026 – Jul 2026", sortKey: 202606, skills: ["Visual storytelling", "Content creation"] },
  { id: "munsters", organization: "MUNsters Club", role: "Associate Director General and Social Media & Content Creation Head", field: "Leadership", group: "MUN & Extracurricular Experience", engagement: "Student leadership", dateDisplay: "Feb 2026 – May 2026", sortKey: 202602, skills: ["Model United Nations", "Social media", "Content creation", "Leadership"] },
  { id: "assisi-2025", organization: "AMUN 2025", role: "Vice Chairperson - International Press", field: "Leadership", group: "MUN & Extracurricular Experience", engagement: "Student leadership", dateDisplay: "Aug 2025", sortKey: 202508, skills: ["Photojournalism", "Leadership", "Communication"] },
  { id: "nathan-photos", organization: "Nathan Photos", role: "Photography Intern", field: "Professional", group: "Internships & Professional Experience", engagement: "Internship", dateDisplay: "2025", sortKey: 202500, skills: ["Photography", "Architectural photography"] },
  { id: "munic-2025", organization: "MUNIC 2025", role: "Head of Content Creation & Media", field: "Leadership", group: "MUN & Extracurricular Experience", engagement: "Student leadership", dateDisplay: "2025", sortKey: 202500, skills: ["Content creation", "Media", "Leadership"] },
  { id: "kerala-startup-mission", organization: "Kerala Startup Mission", role: "Photographer - Kerala Innovation Festival 2025", field: "Media", group: "Creative & Media Experience", engagement: "Media assignment", dateDisplay: "2025", sortKey: 202500, skills: ["Photography"] },
  { id: "munic-2026", organization: "MUNIC MUN", role: "Media Head", field: "Leadership", group: "MUN & Extracurricular Experience", engagement: "Student leadership", dateDisplay: "2026", sortKey: 202600, skills: ["Media", "Leadership"] },
  { id: "assisi-viswajyothi-2026", organization: "Assisi & Viswajyothi MUN", role: "Chair of Photography", field: "Leadership", group: "MUN & Extracurricular Experience", engagement: "Student leadership", dateDisplay: "2026", sortKey: 202600, skills: ["Photography", "Leadership"] },
];

// Newest first.
export const chronologicalExperience = [...experience].sort((a, b) => (b.sortKey ?? 999999) - (a.sortKey ?? 999999));
const experienceGroupOrder: ExperienceGroupName[] = ["Creative & Media Experience", "Internships & Professional Experience", "Leadership & Organisations", "MUN & Extracurricular Experience", "Campus Involvement"];
export const experienceGroups = experienceGroupOrder.map((name) => ({ name, items: chronologicalExperience.filter((item) => item.group === name) })).filter((group) => group.items.length > 0);

export const education = {
  qualification: "B.Tech - Computer Science and Business Systems",
  institution: "Rajagiri School of Engineering & Technology",
  status: "Student",
  years: "2025 – 2029 (expected)",
  cgpa: "8.72 / 10",
  coursework: ["Data Structures", "Database Management Systems", "Computational Statistics", "Programming in C", "Python"],
};

export const skills = {
  creative: ["Photography", "Videography", "Video editing", "Visual storytelling", "Architectural photography", "Portrait photography", "Commercial photography", "Photojournalism", "Graphic design", "Social media & content creation", "Event photography"],
  tools: ["Adobe Premiere Pro", "CapCut", "Adobe Lightroom", "Adobe Photoshop"],
  professional: ["Leadership", "Communication", "Documentation", "Marketing", "Social media", "Content creation", "Decision-making", "Collaboration"],
  interests: ["Model United Nations", "Music composition", "Drums", "Keyboard"],
};

/** Edwin composes a little and is taking a break from it. The course was provided by his college. */
export const music = {
  title: "Drummer and keyboardist",
  course: "Music Technology course, six months",
  detail: "Provided by RSET, with film composer Jakes Bejoy as mentor and organiser.",
};

export const languages = [
  { name: "English", proficiency: "Full professional proficiency" },
  { name: "Hindi", proficiency: "Limited working proficiency" },
  { name: "Malayalam", proficiency: "Native or bilingual proficiency" },
];


