import { Bangers, Cairo, Lalezar, Permanent_Marker, Poppins } from "next/font/google";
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

export const metadata = { title: "Luminode: Issue #1" };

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
