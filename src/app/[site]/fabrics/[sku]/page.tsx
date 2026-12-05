import { notFound } from "next/navigation";
import { Suspense } from "react";
import { site as siteParam } from "next/root-params";
import { getFabric } from "@/lib/api";
import { getDict } from "@/lib/dict";
import { getSite, type SiteConfig } from "@/lib/sites";
import { InquiryForm } from "@/components/InquiryForm";

export default async function FabricDetailPage({ params }: PageProps<"/[site]/fabrics/[sku]">) {
  const site = getSite(await siteParam());
  return (
    <Suspense fallback={<p className="py-10 text-neutral-500">…</p>}>
      <Detail site={site} params={params} />
    </Suspense>
  );
}

async function Detail({ site, params }: { site: SiteConfig; params: Promise<{ sku: string }> }) {
  const { sku } = await params;
  const f = await getFabric(site, decodeURIComponent(sku));
  if (!f) notFound();
  const t = getDict(site.key);
  const rows: [string, string | null][] = [
    [t.spec.composition, f.composition],
    [t.spec.width, f.widthCm ? `${f.widthCm} cm` : null],
    [t.spec.weight, f.weightGsm ? `${f.weightGsm} g/m²` : null],
    [t.spec.grade, f.grade],
    [t.spec.defect, f.defectNote],
    [t.spec.colors, f.colors.join(", ") || null],
    [t.spec.moq, f.moq],
    [t.spec.price, f.priceNote ?? t.spec.priceDefault],
    [t.spec.stock, f.rollsInStock > 0 ? `${f.rollsInStock} ${t.spec.rolls}` : null],
  ];
  return (
    <div className="grid gap-10 py-10 lg:grid-cols-2">
      <div className="grid gap-3">
        {f.media.length === 0 && <div className="aspect-square rounded-lg bg-neutral-100" />}
        {f.media.map((m) =>
          m.kind === "VIDEO" ? (
            <video key={m.url} src={m.url} controls className="w-full rounded-lg" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.url} src={m.url} alt={m.alt ?? f.name} className="w-full rounded-lg object-cover" />
          ),
        )}
      </div>
      <div>
        <p className="text-sm text-neutral-500">{f.sku}</p>
        <h1 className="text-2xl font-bold">{f.name}</h1>
        {f.description && <p className="mt-3 text-neutral-600">{f.description}</p>}
        <table className="mt-6 w-full text-sm">
          <tbody>
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <tr key={k} className="border-b border-neutral-200">
                  <th className="w-32 py-2 text-left font-medium text-neutral-500">{k}</th>
                  <td className="py-2">{v}</td>
                </tr>
              ))}
          </tbody>
        </table>
        <div className="mt-8">
          <InquiryForm site={site.key} fabricSku={f.sku} />
        </div>
      </div>
    </div>
  );
}
