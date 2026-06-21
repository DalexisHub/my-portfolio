import type { Metadata } from "next";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre Mi",
  description: `Conoce mas sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skills = [
    "JavaScript/TypeScript",
    "React & Next.js",
    "Node.js & Express",
    "PostgreSQL & MongoDB",
    "Tailwind CSS",
    "Git & GitHub",
    "Docker",
    "AWS",
  ];

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-bold uppercase text-emerald-700">
          Perfil
        </p>
        <h1 className="mb-10 text-4xl font-black text-slate-950 md:text-6xl">
          Sobre Mi
        </h1>

        <div className="mb-14 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-xl">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm md:col-span-2">
            <h2 className="mb-4 text-3xl font-black text-slate-950">
              ¡Hola! Soy {personalInfo.name}
            </h2>
            <div className="space-y-4 text-lg leading-8 text-slate-600">
              <p>
                Soy un desarrollador full stack apasionado por crear
                experiencias web excepcionales. Me especializo en construir
                aplicaciones modernas, escalables y preparadas para buscadores.
              </p>
              <p>
                Mi enfoque esta en escribir codigo limpio, mantenible y
                eficiente, siempre buscando las mejores practicas y las ultimas
                tecnologias para entregar productos de alta calidad.
              </p>
              <p>
                Cuando no estoy programando, me gusta contribuir a proyectos de
                codigo abierto, escribir articulos tecnicos y aprender nuevas
                tecnologias.
              </p>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="mb-6 text-3xl font-black text-slate-950">
            Habilidades Tecnicas
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-lg border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <p className="font-bold text-slate-800">{skill}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
