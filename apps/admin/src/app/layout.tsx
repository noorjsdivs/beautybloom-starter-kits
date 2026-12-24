import { FullVersionBar, KitFooter } from "@beauty-bloom/ui/full-version";
import { Logo } from "@beauty-bloom/ui/logo";
import type { Metadata } from "next";
import { Poppins, Urbanist } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Beauty Bloom admin" },
  description: "A Next.js 16 dashboard and seller portal on a small sample data layer.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${urbanist.variable}`}>
      <body>
        <FullVersionBar missing="staff roles, order handling, refunds, reports and settings" />
        <header className="border-b border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/">
              <Logo caption="Admin console" />
            </Link>
            <nav aria-label="Main" className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-accent">
                Admin
              </Link>
              <Link href="/seller" className="hover:text-accent">
                Seller portal
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <KitFooter />
      </body>
    </html>
  );
}
