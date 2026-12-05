import Link from "next/link";
import { Suspense } from "react";
import { site as siteParam } from "next/root-params";
import { getFabrics, getMaterials } from "@/lib/api";
import { getDict } from "@/lib/dict";
import { getSite, type SiteConfig } from "@/lib/sites";
import { FabricGrid } from "@/components/FabricGrid";

export default async function FabricsPage({ searchParams }: PageProps<"/[site]/fabrics">) {
  const site = getSite(await siteParam());
  const t = getDict(site.key);
  const materials = await getMaterials(site);
  return (
    <div className="py-10">
      <h1 className="mb-6 text-2xl font-bold">{t.allFabrics}</h1>
      <ul className="mb-8 flex flex-wrap gap-2">
        <li>
          <Link href={`/${site.key}/fabrics`} className="block rounded-full border border-neutral-300 px-4 py-1.5 text-sm">
            {site.locale === "en" ? "All" : "전체"}
          </Link>
        </li>
        {materials.map((m) => (
          <li key={m.code}>
            <Link href={`/${site.key}/fabrics?material=${m.code}`} className="block rounded-full border border-neutral-300 px-4 py-1.5 text-sm">
              {m.name}
            </Link>
          </li>
        ))}
      </ul>
      <Suspense fallback={<p className="text-neutral-500">…</p>}>
        <Results site={site} searchParams={searchParams} empty={t.noItems} />
      </Suspense>
    </div>
  );
}

async function Results({
  site,
  searchParams,
  empty,
}: {
  site: SiteConfig;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  empty: string;
}) {
  const sp = await searchParams;
  const material = typeof sp.material === "string" ? sp.material : undefined;
  const page = typeof sp.page === "string" ? Number(sp.page) || 0 : 0;
  const result = await getFabrics(site, { material, page });
  return <FabricGrid site={site.key} items={result.items} empty={empty} />;
}
