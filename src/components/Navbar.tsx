import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import type { Lang } from "../types/portfolio";

interface NavbarProps {
  fullName?: string;
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const NAV_ITEMS: { id: string; uz: string; en: string }[] = [
  { id: "hero", uz: "Bosh sahifa", en: "Home" },
  { id: "about", uz: "Haqimda", en: "About" },
  { id: "projects", uz: "Loyihalar", en: "Projects" },
  { id: "experience", uz: "Tajriba", en: "Experience" },
  { id: "education", uz: "Ta'lim", en: "Education" },
  { id: "skills", uz: "Ko'nikmalar", en: "Skills" },
  { id: "contact", uz: "Aloqa", en: "Contact" },
];

export function Navbar({ fullName, lang, setLang }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const initials = (fullName ?? "KB")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  const handleNav = (id: string) => {
    setActiveId(id);
    setOpen(false);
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

  return (
    <header className="fixed inset-x-0 top-5 z-50 flex justify-center px-4">
      <div className="flex items-center gap-2 rounded-full border border-white/12 bg-[#0b0d12]/80 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <Link
          to="/#hero"
          onClick={() => handleNav("hero")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400 text-xs font-bold text-zinc-950 transition hover:bg-emerald-300"
        >
          {initials}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-white text-zinc-950"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {lang === "uz" ? item.uz : item.en}
              </button>
            );
          })}
        </nav>

        <div className="ml-1 flex items-center rounded-full border border-white/10 bg-black/40 p-0.5 text-[10px]">
          {(["uz", "en"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLang(item)}
              className={`cursor-pointer rounded-full px-2.5 py-1 uppercase tracking-wider transition ${
                lang === item
                  ? "bg-emerald-400 font-semibold text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-200 lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="absolute top-16 w-[calc(100%-2rem)] max-w-sm rounded-3xl border border-white/12 bg-[#0b0d12]/95 p-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="rounded-xl px-4 py-2.5 text-left text-sm text-zinc-200 transition hover:bg-white/10"
              >
                {lang === "uz" ? item.uz : item.en}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
