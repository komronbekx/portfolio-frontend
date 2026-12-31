import { ArrowUp, Code2, Globe, Mail, Send } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import type { Lang, Profile } from "../types/portfolio";

interface FooterProps {
  lang: Lang;
  profile: Profile | null;
  liveUrl?: string;
  liveTitle?: string;
}

const QUICK_LINKS: { id: string; uz: string; en: string }[] = [
  { id: "hero", uz: "Bosh sahifa", en: "Home" },
  { id: "about", uz: "Haqimda", en: "About" },
  { id: "projects", uz: "Loyihalar", en: "Projects" },
  { id: "experience", uz: "Tajriba", en: "Experience" },
  { id: "education", uz: "Ta'lim", en: "Education" },
  { id: "skills", uz: "Ko'nikmalar", en: "Skills" },
  { id: "contact", uz: "Aloqa", en: "Contact" },
];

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

export function Footer({ lang, profile, liveUrl, liveTitle }: FooterProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const fullName = profile?.full_name ?? "Komronbek";
  const year = new Date().getFullYear();

  const handleNav = (id: string) => {
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
      }
      return;
    }
    navigate(`/#${id}`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-28 border-t border-white/10 bg-[#050709]/80 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brend / Qisqa ma'lumot */}
          <div className="space-y-4 md:col-span-5">
            <button
              type="button"
              onClick={scrollToTop}
              className="font-display cursor-pointer text-4xl tracking-wide text-white transition hover:text-emerald-400"
            >
              {fullName}
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {lang === "uz"
                ? "Python, Django/DRF va React/TypeScript yordamida ishonchli, tushunarli va kengayuvchan web-tizimlar yarataman."
                : "Building reliable, clean, and scalable web applications with Python, Django/DRF, and React/TypeScript."}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              {profile?.is_open_to_work !== false
                ? lang === "uz"
                  ? "Yangi loyihalarga ochiq"
                  : "Available for projects"
                : lang === "uz"
                  ? "Hozirda band"
                  : "Currently booked"}
            </div>
          </div>

          {/* Tezkor havolalar */}
          <div className="space-y-4 md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              {lang === "uz" ? "Bo'limlar" : "Navigation"}
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="w-fit cursor-pointer text-zinc-400 transition hover:text-emerald-400"
                >
                  {lang === "uz" ? item.uz : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* Ijtimoiy tarmoqlar va tepaga qaytish */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="space-y-4 md:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                {lang === "uz" ? "Tarmoqlar" : "Connect"}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
                {profile?.telegram_url && (
                  <a
                    href={profile.telegram_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Telegram"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-zinc-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                  >
                    <Send className="h-4 w-4" />
                  </a>
                )}
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-zinc-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                )}
                {profile?.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-zinc-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                  >
                    <Code2 className="h-4 w-4" />
                  </a>
                )}
                {profile?.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-zinc-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                )}
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={liveTitle ?? "Live platform"}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-zinc-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-black/50 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-emerald-400/45 hover:text-emerald-400"
            >
              {lang === "uz" ? "Tepaga qaytish" : "Back to top"}
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Pastki chiziq */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {year} {fullName}.{" "}
            {lang === "uz"
              ? "Barcha huquqlar himoyalangan."
              : "All rights reserved."}
          </p>
          <p className="text-zinc-500">
            {lang === "uz" ? "O'zbekiston · UTC+5" : "Uzbekistan · UTC+5"}
          </p>
        </div>
      </div>
    </footer>
  );
}
