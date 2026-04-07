import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./RootLayout.tsx";
import Home from "@/pages/Home.tsx";
import Projects from "@/pages/Projects.tsx";
import Experience from "@/pages/Experience.tsx";
import EducationPage from "@/pages/Education.tsx";
import CertificationsPage from "@/pages/Certifications.tsx";
import Contact from "@/pages/Contact.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "projects", element: <Projects /> },
      { path: "experience", element: <Experience /> },
      { path: "education", element: <EducationPage /> },
      { path: "certifications", element: <CertificationsPage /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);
