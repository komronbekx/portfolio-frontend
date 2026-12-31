import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

const BADGES = [
  // Chap chekka
  {
    label: "API",
    className: "left-[2%] top-[12%]",
    color: "bg-rose-500/15 text-rose-300 border-rose-400/30",
    cursor: "text-rose-400",
    duration: 11,
    x: [0, 10, -6, 0],
    y: [0, 14, -10, 0],
  },
  {
    label: "Django",
    className: "left-[3%] top-[32%]",
    color: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    cursor: "text-emerald-400",
    duration: 13,
    x: [0, -8, 12, 0],
    y: [0, -14, 10, 0],
  },
  {
    label: "DRF",
    className: "left-[5.5%] top-[54%]",
    color: "bg-violet-500/15 text-violet-300 border-violet-400/30",
    cursor: "text-violet-400",
    duration: 10,
    x: [0, 12, -8, 0],
    y: [0, 10, -12, 0],
  },
  {
    label: "Postgres",
    className: "left-[3%] top-[76%]",
    color: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30",
    cursor: "text-fuchsia-400",
    duration: 12.5,
    x: [0, -10, 8, 0],
    y: [0, 12, -8, 0],
  },

  // O'ng chekka
  {
    label: "Docker",
    className: "right-[3%] top-[14%]",
    color: "bg-sky-500/15 text-sky-300 border-sky-400/30",
    cursor: "text-sky-400",
    duration: 11.5,
    x: [0, -10, 8, 0],
    y: [0, 12, -10, 0],
  },
  {
    label: "Celery",
    className: "right-[2.5%] top-[34%]",
    color: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    cursor: "text-amber-400",
    duration: 13.5,
    x: [0, 8, -12, 0],
    y: [0, -12, 10, 0],
  },
  {
    label: "SQL",
    className: "right-[4.5%] top-[54%]",
    color: "bg-teal-500/15 text-teal-300 border-teal-400/30",
    cursor: "text-teal-400",
    duration: 10.5,
    x: [0, -12, 6, 0],
    y: [0, 14, -8, 0],
  },
  {
    label: "Git",
    className: "right-[3.5%] top-[74%]",
    color: "bg-lime-500/15 text-lime-300 border-lime-400/30",
    cursor: "text-lime-400",
    duration: 12.8,
    x: [0, 10, -8, 0],
    y: [0, -10, 14, 0],
  },
];

export function FloatingBadges() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden overflow-hidden xl:block"
    >
      {BADGES.map((badge) => (
        <motion.div
          key={badge.label}
          className={`absolute ${badge.className} flex flex-col items-start opacity-75 will-change-transform`}
          animate={{ x: badge.x, y: badge.y }}
          transition={{
            duration: badge.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <MousePointer2
            className={`-mb-1 -ml-3 h-3.5 w-3.5 fill-current opacity-85 ${badge.cursor}`}
          />
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide ${badge.color}`}
          >
            {badge.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
