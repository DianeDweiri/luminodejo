import "./globals.css";
import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";

export const metadata: Metadata = { title: "404 | Luminode" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center bg-[#fff6cc]">
        <main className="w-full">
          <NotFoundView />
        </main>
      </body>
    </html>
  );
}
