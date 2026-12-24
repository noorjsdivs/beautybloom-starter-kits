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
  title: { default: "Beauty Bloom starter storefront", template: "%s | Beauty Bloom" },
  description: "A Next.js 16 beauty store on a small sample data layer.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${urbanist.variable}`}>
      <body>
        <FullVersionBar missing="sign-in, the basket, checkout and payments" />
        <header className="border-b border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/">
              <Logo caption="Beauty apothecary" />
            </Link>
            <nav aria-label="Main" className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-accent">
                Shop
              </Link>
              <Link href="/?category=skin-care" className="hover:text-accent">
                Skin care
              </Link>
              <Link href="/?category=bath-and-body" className="hover:text-accent">
                Bath &amp; body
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
