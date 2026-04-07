export type Education = {
  school: string;
  degree: string;
  field?: string;
  location?: string;
  start: string;
  end?: string;
  gpa?: string;
  courses?: string[];
  highlights?: string[];
};

export const education: Education[] = [
  {
    school: "Université Cadi Ayyad",
    degree: "Licence",
    field: "Systèmes d’Information Répartis (SIR)",
    location: "Marrakech",
    start: "2024-09",
    end: "2025-07",
    courses: ["Java", "React", "PHP", "MySQL", "Réseaux"],
    highlights: [
      "Développement d’applications web",
      "Bases de données relationnelles",
      "Programmation orientée objet",
    ],
  },
  {
    school: "Université Cadi Ayyad",
    degree: "DEUST",
    field: "MIPC (Mathématiques, Informatique, Physique, Chimie)",
    location: "Marrakech",
    start: "2022-09",
    end: "2024-07",
    courses: ["Algorithmique", "C", "Java", "Mathématiques"],
    highlights: [
      "Fondamentaux en informatique",
      "Résolution de problèmes algorithmiques",
    ],
  },
  {
    school: "Lycée",
    degree: "Baccalauréat",
    field: "Sciences Physiques",
    location: "Maroc",
    start: "2021-09",
    end: "2022-07",
    highlights: [
      "Bases scientifiques solides",
      "Introduction à l’informatique",
    ],
  },
];
