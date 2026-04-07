import { Helmet } from "react-helmet-async";
export default function Experience() {
  return (
    <section className="grid gap-6">
      <Helmet>
        <title>Parcours & Expériences | Khadija Aziz</title>
        <meta
          name="description"
          content="Découvrez le parcours académique et les expériences de Khadija Aziz en développement web, projets full stack et formation professionnelle."
        />
      </Helmet>
      <h2 className="text-2xl font-semibold">💼 Parcours & Expériences</h2>

      {/* Formation pratique */}
      <article className="border rounded-2xl p-5 hover:shadow-lg transition">
        <h3 className="font-semibold text-lg">Formation Développement Web</h3>

        <p className="text-sm text-muted-foreground">2025 • MLIA Edu</p>

        <ul className="mt-3 text-sm space-y-1">
          <li>• Développement d’applications avec React (Frontend)</li>
          <li>• Création d’API avec Spring Boot (Backend)</li>
          <li>• Utilisation de Hibernate & JPA pour la gestion des données</li>
          <li>• Travail sur des projets pratiques full-stack</li>
        </ul>
      </article>

      {/* Projet 1 */}
      <article className="border rounded-2xl p-5 hover:shadow-lg transition">
        <h3 className="font-semibold text-lg">
          Plateforme Web de Gestion Immobilière
        </h3>

        <p className="text-sm text-muted-foreground">Projet académique</p>

        <ul className="mt-3 text-sm space-y-1">
          <li>• Développement d’une application web complète</li>
          <li>• Gestion des biens immobiliers et utilisateurs</li>
          <li>• Utilisation de PHP et MySQL</li>
          <li>• Interface utilisateur responsive</li>
        </ul>
      </article>

      {/* Projet 2 */}
      <article className="border rounded-2xl p-5 hover:shadow-lg transition">
        <h3 className="font-semibold text-lg">Application Web Full Stack</h3>

        <p className="text-sm text-muted-foreground">Projet académique</p>

        <ul className="mt-3 text-sm space-y-1">
          <li>• Développement avec React et Java</li>
          <li>• Gestion des données avec MySQL</li>
          <li>• Implémentation de fonctionnalités CRUD</li>
        </ul>
      </article>
    </section>
  );
}
