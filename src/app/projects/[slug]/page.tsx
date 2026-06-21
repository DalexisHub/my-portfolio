import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 py-12">
      <div className="mx-auto max-w-6xl">
      <Link
        href="/projects"
        className="mb-8 inline-block font-bold text-emerald-700 hover:text-slate-950"
      >
        ← Volver a Proyectos
      </Link>

      <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-80 bg-slate-100 lg:min-h-[560px]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>

          <div className="p-8 md:p-12">
            <p className="mb-3 text-sm font-bold uppercase text-emerald-700">
              Proyecto
            </p>
            <h1 className="mb-5 text-4xl font-black text-slate-950 md:text-5xl">
              {project.title}
            </h1>

            <p className="mb-8 text-lg leading-8 text-slate-600">
              {project.description}
            </p>

            <div className="mb-8">
              <h2 className="mb-3 text-2xl font-bold text-slate-950">
                Tecnologias Utilizadas
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600 px-6 py-3 text-center font-bold text-white transition hover:bg-emerald-700"
                >
                  Ver Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-300 px-6 py-3 text-center font-bold text-slate-800 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  Ver Codigo
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
      </div>
    </div>
  );
}
