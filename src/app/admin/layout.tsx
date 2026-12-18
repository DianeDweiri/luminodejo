import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { Bangers, Poppins } from "next/font/google";
import "../globals.css";
import { currentAdmin, destroySession } from "@/lib/auth";
import { btnGhost } from "@/components/admin/ui";
import AdminNav from "@/components/admin/AdminNav";

const bangers = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-bangers" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const dynamic = "force-dynamic";
export const metadata = { title: "Luminode Admin", robots: { index: false, follow: false } };

async function logout() {
  "use server";
  await destroySession();
  redirect("/admin/login");
}

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await currentAdmin();
  return (
    <html lang="en" className={`${bangers.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-bg font-body text-ink">
        {admin ? (
          <div className="mx-auto flex max-w-7xl flex-col gap-6 p-4 md:flex-row md:p-6">
            <aside className="md:sticky md:top-6 md:h-fit md:w-56 md:shrink-0">
              <div className="mb-4 flex items-center justify-between md:block">
                <div className="font-display text-3xl tracking-wide text-brand">Luminode</div>
                <div className="text-xs font-bold text-ink/60">Admin</div>
              </div>
              <AdminNav />
              <form action={logout} className="mt-4 hidden md:block">
                <button type="submit" className={`${btnGhost} w-full`}>Log out</button>
              </form>
            </aside>
            <main className="min-w-0 flex-1">{children}</main>
            <form action={logout} className="md:hidden">
              <button type="submit" className={`${btnGhost} w-full`}>Log out</button>
            </form>
          </div>
        ) : (
          <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
            <div className="w-full">{children}</div>
          </main>
        )}
      </body>
    </html>
  );
}
