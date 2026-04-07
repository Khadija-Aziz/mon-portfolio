import { profile } from "@/data/profile";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto p-6">
      <Helmet>
        <title>Contact | {profile.name}</title>

        <meta
          name="description"
          content={`Contactez ${profile.name}, ${profile.role} basé(e) à ${profile.location}. Email : ${profile.email}`}
        />

        {/* Open Graph (réseaux sociaux) */}
        <meta property="og:title" content={`Contact | ${profile.name}`} />
        <meta
          property="og:description"
          content={`Entrer en contact avec ${profile.name} pour projets, stages ou collaborations.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/portfolio_de_khadija_aziz_en_ligne.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <h1 className="text-3xl font-bold mb-6">Contact</h1>

      <div className="border rounded-2xl p-6 shadow-md bg-white dark:bg-gray-900">
        {/* INFOS */}
        <div className="mb-6">
          <p className="text-lg font-semibold">{profile.name}</p>
          <p className="text-blue-600">{profile.role}</p>

          <p className="mt-2 text-muted-foreground">📧 {profile.email}</p>

          <p className="text-muted-foreground">📍 {profile.location}</p>
        </div>

        {/* SOCIALS */}
        <div className="flex gap-4 mb-6">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 border rounded-xl hover:bg-black hover:text-white transition"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* FORMULAIRE */}
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message envoyé !");
          }}
        >
          <input
            type="text"
            placeholder="Votre nom"
            className="border p-3 rounded-xl w-full"
            required
          />

          <input
            type="email"
            placeholder="Votre email"
            className="border p-3 rounded-xl w-full"
            required
          />

          <textarea
            placeholder="Votre message..."
            rows={5}
            className="border p-3 rounded-xl w-full"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Envoyer
          </button>
        </form>
      </div>
    </section>
  );
}
