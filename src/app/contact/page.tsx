import type { Metadata } from "next";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta con ${personalInfo.name} para conversar sobre proyectos web, colaboraciones o nuevas oportunidades.`,
  openGraph: {
    title: "Contacto - Portafolio",
    description: `Ponte en contacto con ${personalInfo.name}, ${personalInfo.title}.`,
    url: `${personalInfo.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 py-16">
      <div className="mx-auto max-w-6xl">
      <div className="mb-12 max-w-3xl">
        <p className="mb-3 text-sm font-bold uppercase text-emerald-700">
          Hablemos
        </p>
        <h1 className="mb-4 text-4xl font-black text-slate-950 md:text-6xl">
          Contacto
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          ¿Tienes una idea, propuesta o proyecto en mente? Puedes escribirme por
          correo o revisar mis perfiles profesionales.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <a
          href={`mailto:${personalInfo.email}`}
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
        >
          <span className="mb-3 block text-sm font-bold uppercase text-emerald-700">
            Email
          </span>
          <p className="break-words text-lg font-bold text-slate-950">
            {personalInfo.email}
          </p>
        </a>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
        >
          <span className="mb-3 block text-sm font-bold uppercase text-emerald-700">
            GitHub
          </span>
          <p className="text-lg font-bold text-slate-950">Ver repositorios</p>
        </a>

        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
        >
          <span className="mb-3 block text-sm font-bold uppercase text-emerald-700">
            LinkedIn
          </span>
          <p className="text-lg font-bold text-slate-950">
            Perfil profesional
          </p>
        </a>
      </div>
      </div>
    </div>
  );
}
