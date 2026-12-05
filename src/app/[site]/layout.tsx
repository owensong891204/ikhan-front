import type { Metadata } from "next";
import { site as siteParam } from "next/root-params";
import { getSite } from "@/lib/sites";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactDock } from "@/components/ContactDock";
import "./globals.css";

export async function generateStaticParams() {
  return [{ site: "kr" }, { site: "global" }];
}

export async function generateMetadata(): Promise<Metadata> {
  const site = getSite(await siteParam());
  return site.key === "global"
    ? {
        title: { default: "IKHAN TRADING | Korean fabric stock supplier", template: "%s | IKHAN TRADING" },
        description: "Korean fabric stocklots on rolls: ITY, silk, cotton and more. Weekly container shipments.",
      }
    : {
        title: { default: "익한무역 | B급 원단 롤 재고", template: "%s | 익한무역" },
        description: "ITY, 실크, 면 등 B급 원단 롤 재고 대량 보유. 매주 입고, 카카오톡 상담.",
      };
}

export default async function SiteLayout({ children }: LayoutProps<"/[site]">) {
  const site = getSite(await siteParam());
  return (
    <html lang={site.locale}>
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        <Header site={site.key} />
        <main className="mx-auto max-w-6xl px-4 pb-24">{children}</main>
        <Footer site={site.key} />
        <ContactDock site={site.key} />
      </body>
    </html>
  );
}
