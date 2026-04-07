import type { Certification } from "@/data/certifications";
import clsx from "clsx";

function mmYYYY(s: string) {
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function CertificationCard({ c }: { c: Certification }) {
  const isExpired =
    c.status === "expired" || (c.expiryDate && c.expiryDate < c.issueDate);

  return (
    <article
      className={clsx(
        "border rounded-2xl p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 bg-white dark:bg-gray-900",
        isExpired && "opacity-70",
      )}
      aria-label={`Certification ${c.title}`}
    >
      {/* Image badge */}
      {c.image && (
        <img
          src={c.image}
          alt={c.imageAlt ?? c.title}
          width={256}
          height={256}
          loading="lazy"
          className="w-20 h-20 object-contain rounded mb-3 mx-auto"
        />
      )}

      {/* Title */}
      <h3 className="font-semibold text-center leading-snug">{c.title}</h3>

      {/* Infos */}
      <p className="text-sm text-muted-foreground text-center">
        {c.issuer} • {mmYYYY(c.issueDate)}
        {c.expiryDate ? ` → ${mmYYYY(c.expiryDate)}` : ""}
        {c.credentialId ? ` • ID ${c.credentialId}` : ""}
      </p>

      {/* Status badge */}
      <div className="flex justify-center mt-2">
        {!isExpired && (
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
            Active
          </span>
        )}
        {isExpired && (
          <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-600">
            Expirée
          </span>
        )}
        {c.status === "revoked" && (
          <span className="text-xs px-2 py-1 rounded-full bg-red-200 text-red-700">
            Révoquée
          </span>
        )}
      </div>

      {/* Skills (tags) */}
      {c.skills?.length ? (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {c.skills.map((skill) => (
            <span
              key={skill}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : null}

      {/* Actions */}
      <div className="mt-4 flex justify-center gap-3 text-sm">
        {c.credentialUrl && (
          <a
            className="underline hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            href={c.credentialUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Voir le certificat ${c.title}`}
          >
            Voir
          </a>
        )}
      </div>
    </article>
  );
}
