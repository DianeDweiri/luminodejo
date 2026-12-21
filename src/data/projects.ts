import { extra } from "@/data/data";

export const iconKeys = [
  "sun",
  "sparkles",
  "moon",
  "orbit",
  "users",
  "flask",
  "rocket",
  "telescope",
  "globe",
] as const;
export type IconKey = (typeof iconKeys)[number];

export type SeedProject = {
  icon: IconKey;
  title_en: string;
  title_ar: string;
  text_en: string;
  text_ar: string;
  tag_en: string;
  tag_ar: string;
  button_en: string;
  button_ar: string;
  url_en: string;
  url_ar: string;
};

const LABS = "https://luminodelabs.space";
// Lab 02 (external physics laboratory): the address the Labs site itself links to
const LAB2 = "https://luminodelabs.abbasyemen2.workers.dev/";

function experiment(
  slug: string,
  icon: IconKey,
  en: { t: string; d: string },
  ar: { t: string; d: string }
): SeedProject {
  return {
    icon,
    title_en: en.t,
    title_ar: ar.t,
    text_en: en.d,
    text_ar: ar.d,
    tag_en: "Experiment",
    tag_ar: "تجربة",
    button_en: "Start experiment",
    button_ar: "ابدأ التجربة",
    url_en: `${LABS}/en/experiments/${slug}`,
    url_ar: `${LABS}/ar/experiments/${slug}`,
  };
}

const experiments: SeedProject[] = [
  experiment(
    "eclipse",
    "sun",
    { t: "Eclipse Simulator", d: "Drag the Moon's orbit and watch eclipses form in real time." },
    { t: "محاكي الكسوف", d: "حرّك مدار القمر وشاهد الكسوف يتشكل لحظة بلحظة." }
  ),
  experiment(
    "star-swap",
    "sparkles",
    { t: "Star Swap", d: "Replace the Sun with a black hole or a neutron star and watch the effect." },
    { t: "تبديل النجوم", d: "استبدل الشمس بثقب أسود أو نجم نيوتروني وشاهد التأثير." }
  ),
  // the Labs site uses "black-hole" for the lunar eclipse and "exoplanet" for the space object builder
  experiment(
    "black-hole",
    "moon",
    { t: "Lunar Eclipse", d: "See how a lunar eclipse happens in different conditions." },
    { t: "خسوف القمر", d: "شاهد كيف يحدث خسوف القمر في ظروف مختلفة." }
  ),
  experiment(
    "exoplanet",
    "orbit",
    { t: "Build a Space Object", d: "Discover how different space objects are created." },
    { t: "ابنِ جرماً فضائياً", d: "اكتشف كيف تتشكل الأجرام الفضائية المختلفة." }
  ),
];

// experiments + the "side quests" already written in data.ts
export function builtInProjects(): SeedProject[] {
  const quests = extra.en.quests.map((en, i): SeedProject => {
    const ar = extra.ar.quests[i] ?? en;
    const lab = /luminodelabs\.space/.test(en.url);
    return {
      icon: lab ? "flask" : "users",
      title_en: en.title,
      title_ar: ar.title,
      text_en: en.text,
      text_ar: ar.text,
      tag_en: lab ? "Lab 02" : "Community",
      tag_ar: lab ? "المختبر 2" : "المجتمع",
      button_en: en.button,
      button_ar: ar.button,
      url_en: lab ? LAB2 : en.url,
      url_ar: lab ? LAB2 : ar.url,
    };
  });
  return [...experiments, ...quests];
}
