import { profile } from "@/data/profile";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <section className="grid gap-10 md:grid-cols-2 items-center">
      <Helmet>
        <title>{profile.name} — Portfolio</title>
        <meta
          name="description"
          content="Portfolio personnel : IA, SIG, DevSecOps, développement full stack."
        />
      </Helmet>
  
      {/* LEFT SIDE */}
      <div>
        
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          {profile.name}
        </h1>

        <p className="mt-3 text-xl text-blue-600 font-medium">{profile.role}</p>

        <p className="mt-4 text-muted-foreground leading-relaxed">
          {profile.about}
        </p>

        {/* Skills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 text-sm rounded-full border bg-gray-100 dark:bg-gray-800"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <Link
            to="/projects"
            className="px-4 py-2 rounded-xl border hover:bg-black hover:text-white transition"
          >
            Voir mes projets
          </Link>

          <Link
            to="/contact"
            className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Me contacter
          </Link>
        </div>

        {/* Socials */}
        <div className="mt-6 flex gap-4 text-sm">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="underline focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Badges */}
        <div className="mt-6 flex flex-wrap gap-2 text-sm">
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700">
            SIR (2025)
          </span>
        </div>
      </div>

      {/* RIGHT SIDE (IMAGE) */}
      <div className="flex justify-center">
        <img
          src="/portfolio_de_khadija_aziz_en_ligne.png"
          alt="Image informatique"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-3xl shadow-lg"
        />
      </div>
    </section>
  );
}
