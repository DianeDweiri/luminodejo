import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Code2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Lang } from "@/data/data";
import { founder, layan, luminode } from "@/data/links";

type Item = { icon: LucideIcon; label: string; sub: string; href: string; external?: boolean };

const copy = {
  en: {
    kicker: "FIND US",
    title: "All our links, one page",
    lum: "Luminode",
    lumSub: "The platform and the crew",
    diane: "Diane Dweiri",
    dianeSub: "Founder, AI and web",
    layan: "Layan Alabbadi",
    layanSub: "Founder, plans and software",
    website: "Website",
    labs: "Luminode Labs",
    email: "Email",
    phone: "Phone",
    portfolio: "Portfolio",
  },
  ar: {
    kicker: "تجدنا هنا",
    title: "كل روابطنا في مكان واحد",
    lum: "لومينود",
    lumSub: "المنصة والفريق",
    diane: "Diane Dweiri",
    dianeSub: "مؤسِّسة، الذكاء الاصطناعي والويب",
    layan: "Layan Alabbadi",
    layanSub: "مؤسِّسة، التخطيط والبرمجيات",
    website: "الموقع",
    labs: "مختبرات لومينود",
    email: "البريد",
    phone: "الهاتف",
    portfolio: "معرض الأعمال",
  },
};

function Row({ icon: Icon, label, sub, href, external = true }: Item) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-2xl border-4 border-line bg-bg p-3 transition hover:-translate-y-1 hover:bg-sun hover:text-ink"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-line bg-sun text-ink">
        <Icon size={20} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{label}</span>
        <span className="block truncate text-sm opacity-80" dir="ltr">{sub}</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="shrink-0 transition group-hover:rotate-12" />
    </a>
  );
}

export default function Links({ lang }: { lang: Lang }) {
  const c = copy[lang];

  const team: Item[] = [
    { icon: Camera, label: "Instagram", sub: "@luminodejo", href: luminode.instagram },
    { icon: Briefcase, label: "LinkedIn", sub: "Luminode", href: luminode.linkedin },
    { icon: Mail, label: c.email, sub: luminode.email, href: `mailto:${luminode.email}`, external: false },
    { icon: Phone, label: c.phone, sub: luminode.phone, href: `tel:${luminode.phone.replace(/ /g, "")}`, external: false },
  ];

  const diane: Item[] = [
    { icon: User, label: c.portfolio, sub: "Diane Dweiri", href: founder.portfolio },
    { icon: Briefcase, label: "LinkedIn", sub: "Diane Dweiri", href: founder.linkedin },
    { icon: Code2, label: "GitHub", sub: "@DianeDweiri", href: founder.github },
    { icon: Camera, label: "Instagram", sub: "@dianedweiri", href: founder.instagram },
    { icon: Mail, label: c.email, sub: founder.email, href: `mailto:${founder.email}`, external: false },
  ];

  const her: Item[] = [
    { icon: Briefcase, label: "LinkedIn", sub: "Layan Alabbadi", href: layan.linkedin },
    { icon: Camera, label: "Instagram", sub: "@_.lleyana", href: layan.instagram },
    { icon: Code2, label: "GitHub", sub: "@leyana-alabbadi", href: layan.github },
    { icon: Phone, label: c.phone, sub: layan.phone, href: `tel:${layan.phoneTel}`, external: false },
    { icon: Mail, label: c.email, sub: layan.email, href: `mailto:${layan.email}`, external: false },
  ];

  const groups = [
    { title: c.lum, sub: c.lumSub, items: team, span: "md:col-span-2 lg:col-span-1", tilt: "md:-rotate-1" },
    { title: c.diane, sub: c.dianeSub, items: diane, span: "", tilt: "md:rotate-1" },
    { title: c.layan, sub: c.layanSub, items: her, span: "", tilt: "md:-rotate-1" },
  ];

  return (
    <section id="links" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
      <span className="inline-block -rotate-2 rounded-full border-4 border-line bg-sun px-4 py-1 font-display text-xl text-ink">
        {c.kicker}
      </span>
      <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.title}</h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <article key={g.title} className={`panel overflow-hidden ${g.span} ${g.tilt}`}>
            <header className="border-b-4 border-line bg-sun p-4 text-ink">
              <h3 className="break-words font-display text-4xl" dir="ltr">{g.title}</h3>
              <p className="font-semibold">{g.sub}</p>
            </header>
            <div className="flex flex-col gap-3 p-4">
              {g.items.map((item) => (
                <Row key={item.label + item.href} {...item} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
