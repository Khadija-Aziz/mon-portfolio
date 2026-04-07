import { education } from "@/data/education";
import { Helmet } from "react-helmet-async";
function fmt(s?: string) {
  if (!s) return "Présent";
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function EducationPage() {
  return (
    <section className="grid gap-8">
      <Helmet>
        <title>Formations | Khadija AZIZ</title>
        <meta
          name="description"
          content="Parcours académique de Khadija AZIZ en informatique : Licence SIR, université Cadi Ayyad, compétences et cours suivis."
        />
      </Helmet>

      <h2 className="text-2xl font-semibold text-center">🎓 Formations</h2>

      <ol className="relative border-s-2 border-gray-300 dark:border-gray-700">
        {education.map((e) => (
          <li key={e.school + e.start} className="ms-6 pb-8 relative">
            {/* Point timeline */}
            <span className="absolute -left-3 top-3 w-3 h-3 bg-blue-600 rounded-full"></span>

            <article className="border rounded-2xl p-5 hover:shadow-lg transition bg-white dark:bg-gray-900">
              {/* Titre */}
              <h3 className="font-semibold text-lg">
                {e.degree}
                {e.field ? ` — ${e.field}` : ""}
              </h3>

              <p className="text-sm text-gray-500">{e.school}</p>

              {/* Date + location */}
              <p className="text-sm text-muted-foreground mt-1">
                {fmt(e.start)} — {fmt(e.end)}
                {e.location ? ` • ${e.location}` : ""}
                {e.gpa ? ` • GPA ${e.gpa}` : ""}
              </p>

              {/* Cours */}
              {e.courses?.length ? (
                <p className="mt-3 text-sm">
                  📚 <span className="font-medium">Cours :</span>{" "}
                  {e.courses.slice(0, 5).join(", ")}
                </p>
              ) : null}

              {/* CV */}
              {e.courses?.length && e.courses.length > 5 ? (
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm underline mt-2 inline-block text-blue-600"
                >
                  Voir le CV complet
                </a>
              ) : null}

              {/* Highlights */}
              {e.highlights?.length ? (
                <ul className="mt-3 space-y-1 text-sm">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
