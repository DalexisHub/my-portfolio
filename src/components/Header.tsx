import Link from "next/link";
import { personalInfo } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 shadow-sm backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-xl font-extrabold text-slate-950"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500 text-sm font-black text-white shadow-sm">
              A
            </span>
            <span>{personalInfo.name}</span>
          </Link>
          <ul className="flex flex-wrap gap-2 text-sm font-semibold">
            <li>
              <Link
                href="/"
                className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Inicio
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Proyectos
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Sobre Mi
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="rounded-lg bg-emerald-600 px-3 py-2 text-white transition hover:bg-emerald-700"
              >
                Contacto
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
