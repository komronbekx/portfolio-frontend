import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Mail,
  Send,
} from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { EASE_EDITORIAL, KineticReveal } from "../components/MotionPrimitives";
import { FloatingBadges } from "../components/FloatingBadges";
import type {
  EducationItem,
  ExperienceItem,
  Lang,
  Profile,
  ProjectListItem,
  ServiceItem,
  SiteContent,
  Skill,
  SkillCategory,
} from "../types/portfolio";

interface HomePageProps {
  lang: Lang;
  profile: Profile | null;
  content: SiteContent | null;
  services: ServiceItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: Skill[];
  projects: ProjectListItem[];
  loading: boolean;
  error: string | null;
}

const CATEGORY_LABELS: Record<SkillCategory, { uz: string; en: string }> = {
  backend: { uz: "Backend", en: "Backend" },
  frontend: { uz: "Frontend", en: "Frontend" },
  database: { uz: "Ma'lumotlar bazasi", en: "Databases" },
  tools: { uz: "Vositalar", en: "Tooling" },
};

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function HomePage({
  lang,
  profile,
  content,
  services,
  experiences,
  education,
  skills,
  projects,
  loading,
  error,
}: HomePageProps) {
  const featuredProject = useMemo(
    () => projects.find((p) => p.is_featured) ?? projects[0] ?? null,
    [projects],
  );

  const otherProjects = useMemo(
    () =>
      featuredProject
        ? projects.filter((p) => p.id !== featuredProject.id)
        : [],
    [projects, featuredProject],
  );

  const groupedSkills = useMemo(() => {
    const groups: Record<SkillCategory, Skill[]> = {
      backend: [],
      frontend: [],
      database: [],
      tools: [],
    };
    for (const s of skills) groups[s.category]?.push(s);
    return groups;
  }, [skills]);

  const marqueeItems = useMemo(() => {
    const names = skills.map((s) => s.name);
    if (names.length === 0) return [];
    return [...names, ...names];
  }, [skills]);

  return (
    <main className="relative overflow-x-clip pb-28">
      {loading && (
        <div className="mx-auto mt-28 h-80 max-w-6xl animate-pulse rounded-3xl border border-white/10 bg-white/[0.02]" />
      )}
      {error && (
        <div className="mx-auto mt-28 max-w-6xl rounded-2xl border border-rose-500/30 bg-rose-950/30 p-4 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* 00 — HERO (Rasmsiz, 2 ustunli, barcha matnlar backend'dan) */}
      {profile && (
        <section
          id="hero"
          className="relative flex min-h-screen flex-col justify-between pt-28"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[135px]" />

          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center">
            <span className="font-display block text-[26vw] leading-[0.82] text-emerald-500/[0.14] sm:text-[22vw]">
              DEVELOPER
            </span>
          </div>
          <FloatingBadges />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-10 lg:grid-cols-12">
            {/* Chap qism: Asosiy ma'lumot */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-black/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-200 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                {profile.is_open_to_work
                  ? lang === "uz"
                    ? "Loyihalar uchun ochiq"
                    : "Open to work"
                  : lang === "uz"
                    ? "Hozirda band"
                    : "Booked"}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
                  {lang === "uz" ? "Salom, men" : "Hello, I'm"}
                </p>
                <h1 className="font-display text-6xl leading-[0.9] text-white sm:text-8xl lg:text-9xl">
                  {profile.full_name}
                </h1>
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
                {profile.role}
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-zinc-300/90 sm:text-base">
                {profile.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_36px_-8px_rgba(52,211,153,0.9)] transition hover:bg-emerald-300"
                >
                  {lang === "uz" ? "Loyihalarni ko'rish" : "View Projects"}
                  <ArrowRight className="h-4 w-4" />
                </a>
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-5 py-3 text-sm text-zinc-200 backdrop-blur transition hover:border-white/35"
                  >
                    <Code2 className="h-4 w-4 text-emerald-400" />
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>

            {/* O'ng qism: SiteContent (Django Admin orqali boshqariladi) */}
            {content && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className="space-y-4 lg:col-span-5"
              >
                <div className="rounded-3xl border border-white/12 bg-[#090d10]/80 p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em]">
                    <span className="inline-flex items-center gap-2 text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                      {content.currently_label}
                    </span>
                    <span className="font-mono text-zinc-500">
                      {content.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                    {content.currently_text}
                  </p>
                </div>

                {content.metrics.length > 0 && (
                  <div className="grid grid-cols-3 gap-3">
                    {content.metrics.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-[#090d10]/80 p-4 backdrop-blur"
                      >
                        <p className="font-display text-2xl text-white sm:text-3xl">
                          {item.value}
                        </p>
                        <p className="mt-1 text-[11px] text-zinc-400">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {marqueeItems.length > 0 && (
            <div className="relative z-10 overflow-hidden border-y border-white/10 bg-black/55 py-3.5 backdrop-blur">
              <div className="animate-marquee items-center gap-10 pr-10 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300">
                {marqueeItems.map((name, i) => (
                  <span
                    key={`${name}-${i}`}
                    className="inline-flex items-center gap-10"
                  >
                    {name}
                    <span className="h-1.5 w-1.5 rotate-45 bg-emerald-400" />
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 01 — O'ZIM HAQIMDA & XIZMATLAR */}
      {(content || services.length > 0) && (
        <KineticReveal>
          <section
            id="about"
            className="mx-auto mt-28 max-w-7xl scroll-mt-28 border-t border-white/10 px-6 pt-14"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-emerald-400">
              01 —{" "}
              {content?.about_title ??
                (lang === "uz" ? "O'zim haqimda" : "About me")}
            </p>

            {content && (
              <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Chap ustun: hammasi bir xil oddiy matn + tag chiziq */}
                <aside className="space-y-6 text-xs lg:col-span-4 lg:pt-1">
                  <div className="border-b border-white/10 pb-4">
                    <p className="font-mono uppercase tracking-[0.2em] text-zinc-500">
                      {lang === "uz" ? "Joylashuv" : "Location"}
                    </p>
                    <p className="mt-1.5 text-sm text-zinc-200">
                      {content.location}
                    </p>
                  </div>

                  <div className="border-b border-white/10 pb-4">
                    <p className="font-mono uppercase tracking-[0.2em] text-zinc-500">
                      {lang === "uz" ? "Tillar" : "Languages"}
                    </p>
                    <p className="mt-1.5 text-sm text-zinc-200">
                      {content.languages}
                    </p>
                  </div>

                  <div className="border-b border-white/10 pb-4">
                    <p className="font-mono uppercase tracking-[0.2em] text-zinc-500">
                      {lang === "uz" ? "Asosiy fokus" : "Focus"}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                      {content.focus_stack}
                    </p>
                  </div>
                </aside>

                {/* O'ng ustun: Inter shrift, chap-o'ng muvozanatli */}
                <div className="space-y-6 lg:col-span-8">
                  <p className="text-xl font-normal leading-[1.45] text-zinc-100 text-pretty sm:text-2xl lg:text-[26px]">
                    {content.about_lead}
                  </p>
                  {content.about_body && (
                    <p className="text-[15px] leading-relaxed text-zinc-400 text-pretty sm:text-base">
                      {content.about_body}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Xizmatlar */}
            {services.length > 0 && (
              <div
                id="services"
                className="mt-14 grid scroll-mt-28 gap-5 md:grid-cols-3"
              >
                {services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur transition-colors hover:border-emerald-400/35 hover:bg-white/[0.04]"
                  >
                    <span className="font-mono text-xs font-medium text-emerald-400/90">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-medium text-white">
                      {srv.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {srv.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </KineticReveal>
      )}

      {/* 02 — LOYIHALAR */}
      {featuredProject && (
        <KineticReveal>
          <section
            id="projects"
            className="mx-auto mt-36 max-w-7xl scroll-mt-28 space-y-12 border-t border-white/10 px-6 pt-14"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                02 —{" "}
                {lang === "uz" ? "Tanlangan loyihalar" : "Selected Projects"}
              </p>
              <h2 className="font-display mt-2 text-5xl text-white sm:text-7xl">
                {lang === "uz" ? "YARATILGAN " : "BUILT "}
                <span className="text-emerald-400">
                  {lang === "uz" ? "LOYIHALAR" : "SYSTEMS"}
                </span>
              </h2>
            </div>

            {/* Asosiy (Featured) loyiha */}
            <Link
              to={`/projects/${featuredProject.slug}`}
              className="group block overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-emerald-950/35 via-[#070b0d]/85 to-black/75 p-8 backdrop-blur-xl transition hover:border-emerald-400/50 sm:p-11"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-6">
                  <span className="font-display text-3xl text-emerald-400 sm:text-4xl">
                    {featuredProject.title}
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {featuredProject.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.tech_stack.slice(0, 7).map((t) => (
                      <span
                        key={t.id}
                        className="rounded-md border border-white/10 bg-black/55 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                  <div className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-emerald-400">
                    {lang === "uz" ? "Case Study ni ochish" : "Read Case Study"}
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="lg:col-span-6">
                  {featuredProject.cover_image ? (
                    <img
                      src={featuredProject.cover_image}
                      alt={featuredProject.title}
                      className="aspect-[16/10] w-full rounded-2xl border border-white/10 object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-white/10 bg-black/55 text-xs uppercase tracking-[0.2em] text-zinc-500">
                      Preview / Admin orqali rasm qo'shing
                    </div>
                  )}
                </div>
              </div>
            </Link>

            {/* Qolgan loyihalar (2 ustunli grid) */}
            {otherProjects.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {otherProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/projects/${project.slug}`}
                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#070b0d]/85 p-6 backdrop-blur-xl transition hover:border-emerald-400/45 sm:p-7"
                  >
                    <div>
                      <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-black/55">
                        {project.cover_image ? (
                          <img
                            src={project.cover_image}
                            alt={project.title}
                            className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex aspect-[16/10] items-center justify-center px-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                            API / Backend Project
                          </div>
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-white transition group-hover:text-emerald-400">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech_stack.slice(0, 5).map((t) => (
                          <span
                            key={t.id}
                            className="rounded-md border border-white/10 bg-black/55 px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            {t.name}
                          </span>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                        {lang === "uz"
                          ? "Case Study ni ochish"
                          : "Read Case Study"}
                        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </KineticReveal>
      )}

      {/* 03 — TAJRIBA */}
      {experiences.length > 0 && (
        <KineticReveal>
          <section
            id="experience"
            className="mx-auto mt-36 max-w-7xl scroll-mt-28 border-t border-white/10 px-6 pt-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="space-y-3 lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                  03 — {lang === "uz" ? "Tajriba" : "Experience"}
                </p>
                <h2 className="font-display text-5xl leading-[0.95] text-white sm:text-6xl">
                  {lang === "uz" ? "TAJRIBA" : "EXPERIENCE"}
                </h2>
              </div>

              <div className="relative space-y-5 border-l border-emerald-400/30 pl-6 lg:col-span-8">
                {experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="relative rounded-2xl border border-white/10 bg-black/35 p-6 backdrop-blur transition hover:border-emerald-400/40"
                  >
                    <span className="absolute -left-[30px] top-7 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-[#040607]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-white">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-0.5 text-xs font-medium text-emerald-300">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      {exp.company} · {exp.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </KineticReveal>
      )}

      {/* 04 — TA'LIM */}
      {education.length > 0 && (
        <KineticReveal>
          <section
            id="education"
            className="mx-auto mt-36 max-w-7xl scroll-mt-28 border-t border-white/10 px-6 pt-14"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                04 — {lang === "uz" ? "Ta'lim" : "Education"}
              </p>
              <h2 className="font-display mt-2 text-5xl leading-[0.95] text-white sm:text-6xl">
                {lang === "uz" ? "TA'LIM" : "EDUCATION"}
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/35 p-6 backdrop-blur transition hover:border-emerald-400/35"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <span className="text-xs font-semibold text-emerald-400">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">{edu.institution}</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </KineticReveal>
      )}

      {/* 05 — KO'NIKMALAR */}
      {skills.length > 0 && (
        <KineticReveal>
          <section
            id="skills"
            className="mx-auto mt-36 max-w-7xl scroll-mt-28 border-t border-white/10 px-6 pt-14"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                05 —{" "}
                {lang === "uz"
                  ? "Ishlaydigan vositalarim"
                  : "Tools & Technologies"}
              </p>
              <h2 className="font-display mt-2 text-5xl leading-[0.95] text-white sm:text-6xl">
                {lang === "uz" ? "KO'NIKMALAR" : "SKILLS"}
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {(Object.keys(CATEGORY_LABELS) as SkillCategory[]).map((cat) => {
                const items = groupedSkills[cat];
                if (!items.length) return null;
                return (
                  <div
                    key={cat}
                    className="rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur"
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                      {lang === "uz"
                        ? CATEGORY_LABELS[cat].uz
                        : CATEGORY_LABELS[cat].en}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill.id}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </KineticReveal>
      )}

      {/* 06 — BOG'LANISH */}
      <KineticReveal>
        <section
          id="contact"
          className="mx-auto mt-36 max-w-7xl scroll-mt-28 border-t border-white/10 px-6 pt-14"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                  06 — {lang === "uz" ? "Bog'lanish" : "Contact"}
                </p>
                <h2 className="font-display mt-3 text-5xl leading-[0.94] text-white sm:text-6xl">
                  {lang === "uz" ? "KELING, BIRGA" : "LET'S BUILD"}
                  <br />
                  <span className="text-emerald-400">
                    {lang === "uz" ? "LOYIHA QURAMIZ." : "SOMETHING GREAT."}
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
                  {lang === "uz"
                    ? "Full-stack web-ilova, REST API yoki hamkorlik bo'yicha to'g'ridan-to'g'ri yozishingiz mumkin."
                    : "Reach out directly for full-stack builds, REST APIs, or collaboration."}
                </p>
              </div>

              <div className="space-y-3">
                {profile?.telegram_url && (
                  <a
                    href={profile.telegram_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-sm backdrop-blur transition hover:border-emerald-400/45 hover:bg-emerald-950/20"
                  >
                    <span className="inline-flex items-center gap-3 font-medium text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                        <Send className="h-4 w-4" />
                      </span>
                      <span>
                        Telegram
                        <span className="block text-xs font-normal text-zinc-400">
                          {lang === "uz" ? "Tezkor aloqa" : "Fastest reply"}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </a>
                )}

                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-sm backdrop-blur transition hover:border-emerald-400/45 hover:bg-emerald-950/20"
                  >
                    <span className="inline-flex items-center gap-3 font-medium text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span>
                        {profile.email}
                        <span className="block text-xs font-normal text-zinc-400">
                          {lang === "uz" ? "Rasmiy so'rovlar" : "Direct email"}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </a>
                )}

                {profile?.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-sm backdrop-blur transition hover:border-emerald-400/45 hover:bg-emerald-950/20"
                  >
                    <span className="inline-flex items-center gap-3 font-medium text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                        <Code2 className="h-4 w-4" />
                      </span>
                      <span>
                        GitHub
                        <span className="block text-xs font-normal text-zinc-400">
                          {lang === "uz"
                            ? "Kod va repozitoriylar"
                            : "Code & repos"}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </a>
                )}

                {profile?.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-sm backdrop-blur transition hover:border-emerald-400/45 hover:bg-emerald-950/20"
                  >
                    <span className="inline-flex items-center gap-3 font-medium text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                        <LinkedInIcon className="h-4 w-4" />
                      </span>
                      <span>
                        LinkedIn
                        <span className="block text-xs font-normal text-zinc-400">
                          {lang === "uz"
                            ? "Professional profil"
                            : "Professional profile"}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </a>
                )}

                {featuredProject?.live_url && (
                  <a
                    href={featuredProject.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-sm backdrop-blur transition hover:border-emerald-400/45 hover:bg-emerald-950/20"
                  >
                    <span className="inline-flex items-center gap-3 font-medium text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                        <Globe className="h-4 w-4" />
                      </span>
                      <span>
                        {featuredProject.title}
                        <span className="block text-xs font-normal text-zinc-400">
                          {lang === "uz"
                            ? "Jonli platformaga o'tish"
                            : "Visit live platform"}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm lang={lang} />
            </div>
          </div>
        </section>
      </KineticReveal>
    </main>
  );
}
