export type Project = {
  title: string;
  period?: string;
  tags: string[];
  summary: string;
  link?: string;
  repo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Plateforme Web de Gestion Immobilière",
    period: "2025",
    tags: ["JDBC", "MySQL", "HTML", "CSS"],
    summary:
      "Développement d’une application web permettant la gestion des biens immobiliers et des utilisateurs, avec une interface responsive et un système CRUD complet.",
    repo: "https://github.com/MalakInTech/Projet_Agence_Immobiliere",
  },
  {
    title: "Application Web Full Stack",
    period: "2025",
    tags: ["React", "Java", "Spring Boot", "MySQL"],
    summary:
      "Conception et développement d’une application full-stack avec React en frontend et Spring Boot en backend, incluant la gestion des données et des opérations CRUD.",
    repo: "https://github.com/Khadija-Aziz/TP-5-D-couvrir-la-gestion-de-l-tat-et-la-structuration-des-composants-React",
  },
  {
    title: "Location-voiture",
    period: "2026",
    tags: ["React", "HTML", "Spring boot", "MySQL"],
    summary:
      "La gestion d’une agence de location de voitures implique le suivi précis d’une flotte de véhicules.",
    repo: "https://github.com/Khadija-Aziz/Location-voiture",
  },
];
