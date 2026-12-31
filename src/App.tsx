import { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ScrollProgressRule } from "./components/MotionPrimitives";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { usePortfolioData } from "./hooks/usePortfolioData";
import type { Lang } from "./types/portfolio";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== "/" || !hash) return;
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  const [lang, setLang] = useState<Lang>("uz");
  const {
    profile,
    content,
    services,
    experiences,
    education,
    skills,
    projects,
    loading,
    error,
  } = usePortfolioData(lang);

  const featuredProject = useMemo(
    () => projects.find((p) => p.is_featured) ?? projects[0] ?? null,
    [projects],
  );

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToHash />
        <div className="bg-noodatiy-mesh relative min-h-screen overflow-x-clip text-zinc-100 selection:bg-emerald-400/25 selection:text-emerald-100">
          <ScrollProgressRule />

          {/* Harakatlanuvchi ambient nurlar */}
          <div className="animate-float-slow pointer-events-none fixed -left-32 top-24 h-[420px] w-[420px] rounded-full bg-emerald-500/[0.08] blur-[130px]" />
          <div className="animate-float-slow pointer-events-none fixed -right-32 bottom-16 h-[460px] w-[460px] rounded-full bg-teal-400/[0.06] blur-[140px]" />

          <Navbar fullName={profile?.full_name} lang={lang} setLang={setLang} />

          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  lang={lang}
                  profile={profile}
                  content={content}
                  services={services}
                  experiences={experiences}
                  education={education}
                  skills={skills}
                  projects={projects}
                  loading={loading}
                  error={error}
                />
              }
            />
            <Route
              path="/projects/:slug"
              element={<ProjectDetailPage lang={lang} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer
            lang={lang}
            profile={profile}
            liveUrl={featuredProject?.live_url}
            liveTitle={featuredProject?.title}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
