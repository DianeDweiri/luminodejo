export const iconKeys = [
  "bot",
  "brain",
  "shield",
  "users",
  "flask",
  "sparkles",
  "rocket",
  "globe",
  "sun",
  "moon",
  "orbit",
  "telescope",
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

// used until you import the projects in the admin (or if the database is down)
export function builtInProjects(): SeedProject[] {
  return [
    {
      icon: "bot",
      title_en: "Mueen",
      title_ar: "معين",
      text_en:
        "A silent-report AI agent for emergencies. It works from any browser, asks at most one question, and prepares a full file for a human operator. Nothing is sent without the operator's approval.",
      text_ar:
        "وكيل ذكي للبلاغ الصامت في حالات الطوارئ. يعمل من أي متصفح، ويسأل سؤالاً واحداً كحد أقصى، ويجهّز ملفاً كاملاً للمشغّل البشري. لا يُرسل أي تنبيه قبل موافقة المشغّل.",
      tag_en: "AI agent",
      tag_ar: "وكيل ذكي",
      button_en: "Open Mueen",
      button_ar: "افتح معين",
      url_en: "https://mueen.luminodejo.com/",
      url_ar: "https://mueen.luminodejo.com/",
    },
    {
      icon: "users",
      title_en: "Orion",
      title_ar: "أوريون",
      text_en: "A social platform for science: share discoveries, follow experiments and learn together.",
      text_ar: "منصة اجتماعية للعلم: شارك اكتشافاتك، تابع التجارب، وتعلّموا معاً.",
      tag_en: "Community",
      tag_ar: "المجتمع",
      button_en: "Visit Orion",
      button_ar: "زيارة أوريون",
      url_en: "https://orion-s.space/",
      url_ar: "https://orion-s.space/",
    },
    {
      icon: "flask",
      title_en: "Luminode Labs",
      title_ar: "مختبرات لومينود",
      text_en:
        "Interactive experiments that make science something you can try yourself, plus a physics laboratory of twelve hands-on experiments.",
      text_ar: "تجارب تفاعلية تجعل العلم شيئاً تجرّبه بنفسك، مع مختبر فيزياء من اثنتي عشرة تجربة عملية.",
      tag_en: "Interactive science",
      tag_ar: "علم تفاعلي",
      button_en: "Open the Labs",
      button_ar: "افتح المختبرات",
      url_en: "https://luminodelabs.space/en",
      url_ar: "https://luminodelabs.space/en",
    },
  ];
}
