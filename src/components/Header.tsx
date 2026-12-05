import Link from "next/link";
import { getDict } from "@/lib/dict";
import { SITES, type SiteKey } from "@/lib/sites";

export function Header({ site }: { site: SiteKey }) {
  const t = getDict(site);
  const base = `/${site}`;
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href={base} className="text-lg font-bold tracking-tight">
          {SITES[site].name}
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href={`${base}/fabrics`}>{t.nav.fabrics}</Link>
          <Link href={`${base}/contact`} className="font-semibold">
            {t.nav.contact}
          </Link>
        </nav>
      </div>
    </header>
  );
}
