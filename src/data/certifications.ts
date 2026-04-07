export type Certification = {
  title: string;
  issuer: string;
  issueDate: string; // "YYYY-MM"
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  tags?: string[];
  image?: string;
  imageAlt?: string;
  status?: "active" | "expired" | "revoked";
};

export const certifications: Certification[] = [
  {
    title: "Développement JakartaEE : Spring",
    issuer: "MLIA Edu",
    issueDate: "2025-01",
    skills: ["Spring", "Java", "Backend"],
    tags: ["Backend", "Java"],
    credentialUrl: "https://mliaedu.toubkalit.com/student/courses/17",
    image: "/certs/mlia-jee.webp.png",
    imageAlt: "Certification Spring",
    status: "active",
  },
  {
    title: "Hibernate & JPA",
    issuer: "MLIA Edu",
    issueDate: "2025-03",
    skills: ["Hibernate", "JPA", "MySQL"],
    tags: ["Backend", "Database"],
    credentialUrl: "https://mliaedu.toubkalit.com/student/courses/28",
    image: "/certs/mlia-hibernate.webp.png",
    imageAlt: "Certification Hibernate JPA",
    status: "active",
  },
];
