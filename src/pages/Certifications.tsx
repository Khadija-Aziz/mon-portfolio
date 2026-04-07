import { certifications } from "@/data/certifications";
import { useMemo, useState } from "react";
import CertificationCard from "@/components/CertificationCard";
import { Helmet } from "react-helmet-async";
export default function CertificationsPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("date");

  const list = useMemo(() => {
    return certifications
      .filter((c) =>
        [c.title, c.issuer, ...(c.tags ?? []), ...(c.skills ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase()),
      )
      .sort((a, b) => {
        if (sort === "issuer") return a.issuer.localeCompare(b.issuer);
        return b.issueDate.localeCompare(a.issueDate);
      });
  }, [q, sort]);

  return (
    <section className="grid gap-6">
      <Helmet>
        <title>Certifications | Khadija AZIZ</title>

        <meta
          name="description"
          content="Découvrez les certifications de Khadija AZIZ en développement web, Java, React, Spring Boot et technologies modernes."
        />

        {/* Open Graph */}
        <meta property="og:title" content="Certifications | Khadija AZIZ" />
        <meta
          property="og:description"
          content="Certifications professionnelles en développement logiciel et technologies web."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/portfolio_de_khadija_aziz_en_ligne.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">Mes Certifications 🎓</h2>

        <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
          {/* Select tri */}
          <select
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={sort}
          >
            <option value="date">📅 Trier par date</option>
            <option value="issuer">🏢 Trier par éditeur</option>
          </select>

          {/* Input filtre */}
          <input
            placeholder="Filtrer (React, Spring, Java...)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="border rounded-xl px-3 py-2 w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filtrer les certifications"
          />
        </div>
      </div>

      {/* Résultat */}
      {list.length === 0 ? (
        <p className="text-sm text-gray-500">Aucune certification trouvée 😅</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((c) => (
            <CertificationCard key={c.title + c.issueDate} c={c} />
          ))}
        </div>
      )}
    </section>
  );
}
