import type {
  ContactPayload,
  Lang,
  Profile,
  ProjectDetail,
  ProjectListItem,
  Skill,
} from "../types/portfolio";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const portfolioApi = {
  getProfile: (lang: Lang) => request<Profile>(`/profile/?lang=${lang}`),

  getSkills: () => request<Skill[]>("/skills/"),

  getProjects: (lang: Lang, featuredOnly = false) => {
    const query = new URLSearchParams({ lang });
    if (featuredOnly) query.set("featured", "true");
    return request<ProjectListItem[]>(`/projects/?${query.toString()}`);
  },

  getProjectDetail: (slug: string, lang: Lang) =>
    request<ProjectDetail>(`/projects/${slug}/?lang=${lang}`),

  sendContact: (payload: ContactPayload) =>
    request<{ id: number; created_at: string }>("/contact/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
