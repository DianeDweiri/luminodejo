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
  return lang === "ar"
    ? { title: "انضم إلى لومينود", description: "انضم إلى فريق لومينود: الإعلام والتصميم والبرمجة والذكاء الاصطناعي والتسويق والمجتمع." }
    : { title: "Join Luminode", description: "Join the Luminode crew: media and design, programming, AI, marketing and community." };
}

export default async function JoinPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!(languages as readonly string[]).includes(lang)) notFound();
  return <Join lang={lang as Lang} />;
}
