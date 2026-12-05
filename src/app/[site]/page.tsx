import Link from "next/link";
import { site as siteParam } from "next/root-params";
import { getFabrics, getInbounds, getMaterials, getPageMedia, getSiteContent } from "@/lib/api";
import { getDict } from "@/lib/dict";
import { getSite } from "@/lib/sites";
import { FabricGrid } from "@/components/FabricGrid";

export default async function HomePage() {
  const site = getSite(await siteParam());
  const t = getDict(site.key);
  const [content, materials, inbounds, latest] = await Promise.all([
    getSiteContent(site),
    getMaterials(site),
    getInbounds(site, 4),
    getFabrics(site),
  ]);

  return (
    <>
      <section className="py-16">
        <h1 className="text-3xl font-bold sm:text-4xl">{content["hero.title"] ?? t.hero.title}</h1>
        <p className="mt-4 max-w-2xl text-neutral-600">{content["hero.subtitle"] ?? t.hero.subtitle}</p>
        <Link href={`/${site.key}/fabrics`} className="mt-8 inline-block rounded-lg bg-neutral-900 px-5 py-3 text-sm font-semibold text-white">
          {t.hero.cta}
        </Link>
      </section>

      {site.key === "global" && <ExportHighlights content={content} />}

      <section className="py-8">
        <h2 className="mb-4 text-xl font-bold">{t.materials}</h2>
        <ul className="flex flex-wrap gap-2">
          {materials.map((m) => (
            <li key={m.code}>
              <Link href={`/${site.key}/fabrics?material=${m.code}`} className="block rounded-full border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-100">
                {m.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {site.key === "kr" && inbounds.length > 0 && (
        <section className="py-8">
          <h2 className="mb-4 text-xl font-bold">{t.inbounds}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {inbounds.map((i) => (
              <li key={i.id} className="rounded-lg border border-neutral-200 p-4">
                <p className="text-xs text-neutral-500">{i.arrivedOn}</p>
                <p className="font-semibold">{i.title}</p>
                {i.note && <p className="mt-1 text-sm text-neutral-600">{i.note}</p>}
                <p className="mt-2 text-xs text-neutral-500">{i.fabrics.map((f) => f.name).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="py-8">
        <h2 className="mb-4 text-xl font-bold">{t.allFabrics}</h2>
        <FabricGrid site={site.key} items={latest.items.slice(0, 8)} empty={t.noItems} />
      </section>

      {site.key === "global" && <WarehouseGallery />}
    </>
  );
}

/** 해외 바이어용 규모 수치. 값은 CMS 의 사이트 문구(stats.*)에서 관리한다. */
function ExportHighlights({ content }: { content: Record<string, string> }) {
  const stats = [
    { key: "stats.containers_per_week", label: "Containers shipped weekly" },
    { key: "stats.warehouse_m2", label: "Warehouse (m²)" },
    { key: "stats.materials", label: "Material types in stock" },
    { key: "stats.years", label: "Years in fabric trade" },
  ];
  return (
    <section className="grid grid-cols-2 gap-4 py-8 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.key} className="rounded-lg bg-neutral-100 p-5">
          <p className="text-2xl font-bold">{content[s.key] ?? "–"}</p>
          <p className="text-sm text-neutral-600">{s.label}</p>
        </div>
      ))}
    </section>
  );
}

async function WarehouseGallery() {
  const site = getSite(await siteParam());
  const media = await getPageMedia(site, "warehouse");
  if (media.length === 0) return null;
  return (
    <section className="py-8">
      <h2 className="mb-4 text-xl font-bold">Our warehouse</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {media.map((m) =>
          m.kind === "VIDEO" ? (
            <video key={m.url} src={m.url} controls className="w-full rounded-lg" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.url} src={m.url} alt={m.alt ?? ""} className="aspect-video w-full rounded-lg object-cover" />
          ),
        )}
      </div>
    </section>
  );
}
