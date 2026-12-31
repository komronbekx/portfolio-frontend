import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Lang } from "../types/portfolio";

interface ContactFormProps {
  lang: Lang;
}

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(
    /\/+$/,
    "",
  ) ?? "http://127.0.0.1:8000/api";

export function ContactForm({ lang }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorText(null);

    try {
      const res = await fetch(`${API_BASE}/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          detail?: string;
        } | null;
        throw new Error(
          data?.detail ||
            (lang === "uz"
              ? "Xabarni yuborishda xatolik yuz berdi."
              : "Failed to send your message."),
        );
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorText(
        err instanceof Error
          ? err.message
          : lang === "uz"
            ? "Tarmoq xatoligi yuz berdi."
            : "Network error occurred.",
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/12 bg-black/55 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition focus:border-emerald-400/70 focus:bg-black/75 focus:outline-none focus:ring-2 focus:ring-emerald-400/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-950/25 via-[#080d0c]/85 to-black/85 p-7 shadow-[0_24px_80px_-28px_rgba(16,185,129,0.28)] backdrop-blur-xl sm:p-9"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <h3 className="text-xl font-semibold text-white">
              {lang === "uz" ? "Xabar yuborish" : "Send a message"}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              {lang === "uz"
                ? "Loyiha, hamkorlik yoki takliflar bo'lsa, qisqacha yozib qoldiring."
                : "Share a brief note about your project, role, or collaboration."}
            </p>
          </div>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
            {lang === "uz" ? "24 soat ichida javob" : "Replies within 24h"}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-400">
              {lang === "uz" ? "Ismingiz" : "Your name"}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === "uz" ? "Masalan, Azizbek" : "e.g. Alex"}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-400">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-zinc-400">
            {lang === "uz" ? "Mavzu (ixtiyoriy)" : "Subject (optional)"}
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={
              lang === "uz"
                ? "Full-stack loyiha yoki Backend API"
                : "Full-stack build or Backend API"
            }
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-zinc-400">
            {lang === "uz" ? "Xabar" : "Message"}
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              lang === "uz"
                ? "Vazifa, muddat va kutilayotgan natija haqida yozing..."
                : "Tell me about scope, timeline, and goals..."
            }
            className={`${inputClass} resize-y`}
          />
        </div>

        {status === "success" && (
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            {lang === "uz"
              ? "Xabaringiz yuborildi. Tez orada javob beraman."
              : "Message sent. I'll get back to you soon."}
          </div>
        )}

        {status === "error" && errorText && (
          <div className="rounded-xl border border-rose-500/35 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
            {errorText}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_32px_-8px_rgba(52,211,153,0.85)] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          {status === "submitting"
            ? lang === "uz"
              ? "Yuborilmoqda..."
              : "Sending..."
            : lang === "uz"
              ? "Xabar yuborish"
              : "Send message"}
        </button>
      </div>
    </form>
  );
}
