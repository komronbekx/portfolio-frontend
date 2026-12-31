import { useEffect, useState } from "react";
import type {
  EducationItem,
  ExperienceItem,
  Lang,
  Profile,
  ProjectListItem,
  ServiceItem,
  SiteContent,
  Skill,
} from "../types/portfolio";

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(
    /\/+$/,
    "",
  ) ?? "http://127.0.0.1:8000/api";

interface PortfolioState {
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

export function usePortfolioData(lang: Lang): PortfolioState {
  const [state, setState] = useState<PortfolioState>({
    profile: null,
    content: null,
    services: [],
    experiences: [],
    education: [],
    skills: [],
    projects: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchJson<T>(path: string): Promise<T> {
      const res = await fetch(`${API_BASE}${path}`);
      if (!res.ok) {
        throw new Error(`${path} -> HTTP ${res.status}`);
      }
      return (await res.json()) as T;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    Promise.all([
      fetchJson<Profile | Profile[]>(`/profile/?lang=${lang}`),
      fetchJson<SiteContent | null>(`/content/?lang=${lang}`),
      fetchJson<ServiceItem[]>(`/services/?lang=${lang}`),
      fetchJson<ExperienceItem[]>(`/experiences/?lang=${lang}`),
      fetchJson<EducationItem[]>(`/education/?lang=${lang}`),
      fetchJson<Skill[]>(`/skills/?lang=${lang}`),
      fetchJson<ProjectListItem[]>(`/projects/?lang=${lang}`),
    ])
      .then(
        ([
          profileRes,
          content,
          services,
          experiences,
          education,
          skills,
          projects,
        ]) => {
          if (cancelled) return;
          const profile = Array.isArray(profileRes)
            ? (profileRes[0] ?? null)
            : profileRes;

          setState({
            profile,
            content,
            services,
            experiences,
            education,
            skills,
            projects,
            loading: false,
            error: null,
          });
        },
      )
      .catch((err: unknown) => {
        if (cancelled) return;
        setState((prev) => ({
          ...prev,
          loading: false,
          error:
            err instanceof Error
              ? err.message
              : "Ma'lumotlarni yuklashda xatolik yuz berdi.",
        }));
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return state;
}
