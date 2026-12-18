import type { ReactNode } from "react";
import { Minus, Square, X } from "lucide-react";

export default function Win({
  title,
  tone = "sun",
  className = "",
  children,
}: {
  title: string;
  tone?: "sun" | "ink";
  className?: string;
  children: ReactNode;
}) {
  const bar = tone === "sun" ? "bg-sun text-ink" : "bg-ink text-sun";
  return (
    <div className={`panel overflow-hidden ${className}`}>
      <div dir="ltr" className={`flex items-center justify-between gap-3 border-b-4 border-line px-3 py-2 ${bar}`}>
        <span className="truncate font-display text-xl sm:text-2xl">{title}</span>
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          {[Minus, Square, X].map((Icon, i) => (
            <span key={i} className="flex h-6 w-6 items-center justify-center border-2 border-line bg-white text-ink">
              <Icon size={12} strokeWidth={3} />
            </span>
          ))}
        </span>
      </div>
      {children}
    </div>
  );
}
