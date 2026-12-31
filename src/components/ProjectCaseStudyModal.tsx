import { useEffect, useState } from "react";
import { ExternalLink, Code2, X } from "lucide-react";
import { portfolioApi } from "../services/api";
import type { Lang, ProjectDetail } from "../types/portfolio";

interface ProjectCaseStudyModalProps {
  slug: string | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  slug,
  lang,
  onClose,
}: ProjectCaseStudyModalProps) {
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setProject(null);
      return;
    }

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
              ? "Loyiha ma’lumotlarini yuklab bo‘lmadi."
              : "Failed to load project details.",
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

  useEffect(() => {
    if (!slug) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [slug, onClose]);

  if (!slug) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="sticky top-0 float-right rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:text-zinc-100"
        >
          <X className="h-4 w-4" />
        </button>

        {loading && (
          <p className="py-12 text-center text-sm text-zinc-400">
            {lang === "uz" ? "Yuklanmoqda..." : "Loading..."}
          </p>
        )}

        {error && (
          <p className="py-12 text-center text-sm text-rose-400">{error}</p>
        )}

        {!loading && !error && project && (
          <div className="space-y-6">
            <div>
              {project.is_featured && (
                <span className="inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs text-emerald-300">
                  Featured Case Study
                </span>
              )}
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-2 text-zinc-400">{project.summary}</p>
            </div>

            {project.cover_image && (
              <img
                src={project.cover_image}
                alt={project.title}
                className="w-full rounded-xl border border-zinc-800 object-cover"
              />
            )}

            <div className="flex flex-wrap gap-2">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech.id}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300"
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
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-white"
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
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 transition hover:border-zinc-700"
                >
                  <Code2 className="h-4 w-4" />
                  GitHub
                </a>
              )}
            </div>

            <div className="space-y-5 border-t border-zinc-800/80 pt-6">
              {project.problem && (
                <section>
                  <h3 className="text-sm font-medium uppercase tracking-wider text-emerald-400">
                    {lang === "uz" ? "Muammo" : "Problem"}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                    {project.problem}
                  </p>
                </section>
              )}

              {project.solution && (
                <section>
                  <h3 className="text-sm font-medium uppercase tracking-wider text-emerald-400">
                    {lang === "uz" ? "Yechim" : "Solution"}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                    {project.solution}
                  </p>
                </section>
              )}

              {project.architecture && (
                <section>
                  <h3 className="text-sm font-medium uppercase tracking-wider text-emerald-400">
                    {lang === "uz" ? "Arxitektura" : "Architecture"}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                    {project.architecture}
                  </p>
                </section>
              )}
            </div>

            {project.gallery.length > 0 && (
              <div className="space-y-3 border-t border-zinc-800/80 pt-6">
                <h3 className="text-sm font-medium uppercase tracking-wider text-zinc-400">
                  {lang === "uz" ? "Skrinshotlar" : "Screenshots"}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((item) => (
                    <figure
                      key={item.id}
                      className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40"
                    >
                      <img
                        src={item.image}
                        alt={item.caption || project.title}
                        className="h-48 w-full object-cover"
                      />
                      {item.caption && (
                        <figcaption className="px-3 py-2 text-xs text-zinc-400">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
