import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Explora mi coleccion de proyectos de desarrollo web y aplicaciones",
  openGraph: {
    title: "Proyectos - Portafolio",
    description: "Explora mi coleccion de proyectos de desarrollo web",
    images: ["/og-projects.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 py-16">
      <div className="mx-auto max-w-6xl">
      <div className="mb-12 max-w-3xl">
        <p className="mb-3 text-sm font-bold uppercase text-emerald-700">
          Trabajo seleccionado
        </p>
        <h1 className="mb-4 text-4xl font-black text-slate-950 md:text-6xl">
          Mis Proyectos
        </h1>
        <p className="text-lg leading-8 text-slate-600">
          Una coleccion de aplicaciones web donde practico arquitectura,
          rendimiento, optimizacion SEO y buenas experiencias de usuario.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      </div>
    </div>
  );
}
