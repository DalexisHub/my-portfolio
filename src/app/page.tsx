import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { personalInfo, projects } from "@/lib/data";

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="mb-4 inline-flex rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
              Next.js · SEO · Rendimiento
            </p>
            <h1 className="mb-6 max-w-3xl text-5xl font-black leading-tight text-slate-950 md:text-7xl">
              Hola, soy {personalInfo.name}. Construyo experiencias web claras
              y veloces.
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              {personalInfo.description}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projects"
                className="rounded-lg bg-emerald-600 px-6 py-3 text-center font-bold text-white transition hover:bg-emerald-700"
              >
                Ver Proyectos
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center font-bold text-slate-800 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                Contactar
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-2xl">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-lg border border-slate-200 bg-white p-5 shadow-xl">
              <p className="text-sm font-bold text-slate-950">
                {personalInfo.title}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Desarrollo moderno con foco en calidad, SEO y performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase text-emerald-700">
              Portfolio
            </p>
            <h2 className="text-3xl font-black text-slate-950 md:text-4xl">
              Proyectos Destacados
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-bold text-emerald-700 transition hover:text-slate-950"
          >
            Ver todos los proyectos →
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
