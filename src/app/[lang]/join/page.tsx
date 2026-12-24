import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { languages, type Lang } from "@/data/data";
import Join from "@/components/Join";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const ar = lang === "ar";

  const title = ar ? "انضم إلى لومينود" : "Join Luminode";
  const description = ar
    ? "انضم إلى فريق لومينود: الإعلام والتصميم والبرمجة والذكاء الاصطناعي والتسويق والمجتمع."
    : "Join the Luminode crew: media and design, programming, AI, marketing and community.";

  const url = `https://luminodejo.com/${lang}/join`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: "https://luminodejo.com/en/join",
        ar: "https://luminodejo.com/ar/join",
      },
    },
  };
}

export default async function JoinPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!(languages as readonly string[]).includes(lang)) notFound();
  return <Join lang={lang as Lang} />;
}
