"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/admin", "Dashboard"],
  ["/admin/crew", "Crew"],
  ["/admin/projects", "Projects"],
  ["/admin/events", "Events"],
  ["/admin/applications", "Applications"],
  ["/admin/messages", "Messages"],
  ["/admin/account", "Account"],
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
      {links.map(([href, label]) => {
        const on = href === "/admin" ? path === href : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`whitespace-nowrap rounded-xl border-2 px-3 py-2 text-sm font-bold transition ${
              on
                ? "border-line bg-sun text-ink shadow-[3px_3px_0_0_var(--color-line)]"
                : "border-transparent text-ink hover:border-line hover:bg-white"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
