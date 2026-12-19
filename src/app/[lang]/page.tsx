import Cover from "@/components/Cover";
import BoomPop from "@/components/BoomPop";
import Origin from "@/components/Origin";
import Chapters from "@/components/Chapters";
import Ticker from "@/components/Ticker";
import Caption from "@/components/Caption";
import Simulations from "@/components/Simulations";
import Stats from "@/components/Stats";
import Events from "@/components/Events";
import Links from "@/components/Links";
import Mission from "@/components/Mission";
import ScrollReveal from "@/components/ScrollReveal";
import PageNav from "@/components/PageNav";
import More from "@/components/More";
import Contact from "@/components/Contact";
import { notFound } from "next/navigation";
import { languages, type Lang } from "@/data/data";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!languages.includes(lang as Lang)) notFound();
  return (
    <>
      <Cover lang={lang as Lang} />
      <Origin lang={lang as Lang} />
      <Chapters lang={lang as Lang} />
      <Ticker lang={lang as Lang} />
      <Caption lang={lang as Lang} en="MEANWHILE, IN THE LAB..." ar="في هذه الأثناء، في المختبر..." />
      <Simulations lang={lang as Lang} />
      <Stats lang={lang as Lang} />
      <Caption lang={lang as Lang} en="AND NOW, THE NEXT MISSION..." ar="وتبدأ المهمة التالية..." />
      <Events lang={lang as Lang} />
      <Caption lang={lang as Lang} en="FIND THE CREW..." ar="اعثر على الفريق..." />
      <Links lang={lang as Lang} />
      <Mission lang={lang as Lang} />
      <ScrollReveal key={lang} />
      <PageNav lang={lang as Lang} />
      <BoomPop />
      <More lang={lang as Lang} />
      <Contact lang={lang as Lang} />
    </>
  );
}
