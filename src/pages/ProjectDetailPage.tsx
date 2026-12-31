import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import { portfolioApi } from "../services/api";
import type { Lang, ProjectDetail } from "../types/portfolio";

interface ProjectDetailPageProps {
  lang: Lang;
}

export function ProjectDetailPage({ lang }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setError(null);

    portfolioApi
      .getProjectDetail(slug, lang)
      .then((data) => {
        if (active) setProject(data);
      })
      .catch(() => {
        if (active) {
          setError(
            lang === "uz"
              ? "Loyiha topilmadi yoki yuklab bo‘lmadi."
              : "Project not found or failed to load.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, lang]);

  return (
    <main className="relative mx-auto max-w-4xl space-y-10 px-6 pb-24 pt-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {lang === "uz" ? "Bosh sahifaga qaytish" : "Back to Home"}
      </Link>

      {loading && (
        <div className="h-64 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.02]" />
      )}

      {error && <p className="text-sm text-rose-400">{error}</p>}

      {!loading && !error && project && (
        <article className="space-y-8">
          <div className="space-y-4">
            {project.is_featured && (
              <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                Featured Case Study
              </span>
            )}
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech_stack.map((tech) => (
              <span
                key={tech.id}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
              >
                {tech.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm text-white transition hover:border-white/30"
              >
                <Code2 className="h-4 w-4" />
                GitHub
              </a>
            )}
          </div>

          {project.cover_image && (
            <img
              src={project.cover_image}
              alt={project.title}
              className="w-full rounded-2xl border border-white/10 object-cover"
            />
          )}

          <div className="space-y-8 border-t border-white/[0.08] pt-8">
            {project.problem && (
              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  {lang === "uz" ? "Muammo" : "Problem"}
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-zinc-300">
                  {project.problem}
                </p>
              </section>
            )}
            {project.solution && (
              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  {lang === "uz" ? "Yechim" : "Solution"}
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-zinc-300">
                  {project.solution}
                </p>
              </section>
            )}
            {project.architecture && (
              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  {lang === "uz" ? "Arxitektura" : "Architecture"}
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-zinc-300">
                  {project.architecture}
                </p>
              </section>
            )}
          </div>

          {project.gallery.length > 0 && (
            <div className="space-y-4 border-t border-white/[0.08] pt-8">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {lang === "uz" ? "Skrinshotlar" : "Screenshots"}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((item) => (
                  <figure
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
                  >
                    <img
                      src={item.image}
                      alt={item.caption || project.title}
                      className="h-52 w-full object-cover"
                    />
                    {item.caption && (
                      <figcaption className="px-4 py-2.5 text-xs text-zinc-400">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}
        </article>
      )}
    </main>
  );
}
