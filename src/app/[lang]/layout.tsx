import { Bangers, Cairo, Lalezar, Permanent_Marker, Poppins } from "next/font/google";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import { languages, type Lang } from "@/data/data";
import "../globals.css";

const bangers = Bangers({ weight: "400", subsets: ["latin"], variable: "--font-bangers" });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker" });
const poppins = Poppins({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-poppins" });
const lalezar = Lalezar({ weight: "400", subsets: ["arabic", "latin"], variable: "--font-lalezar" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });
const fonts = [bangers, marker, poppins, lalezar, cairo].map((f) => f.variable).join(" ");

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const ar = lang === "ar";

  const title = ar
    ? "لومينود | مختبر الإبداع والتكنولوجيا"
    : "Luminode | Creative Technology Lab";

  const description = ar
    ? "لومينود مختبر للإبداع والتكنولوجيا، يجمع المشاريع التفاعلية والتجارب والفعاليات والأشخاص الذين يصنعونها."
    : "Luminode is a creative technology lab sharing interactive projects, experiments, events, and the people building them.";

  const url = `${SITE}/${lang}`;

  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE}/en`,
        ar: `${SITE}/ar`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Luminode",
      title,
      description,
      locale: ar ? "ar_JO" : "en_US",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!languages.includes(lang as Lang)) notFound();

  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={fonts} suppressHydrationWarning>
      <body>
        <Providers>
          <Header lang={lang as Lang} />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
