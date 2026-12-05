import Link from "next/link";
import type { FabricCard } from "@/lib/api";
import type { SiteKey } from "@/lib/sites";

export function FabricGrid({ site, items, empty }: { site: SiteKey; items: FabricCard[]; empty: string }) {
  if (items.length === 0) {
    return <p className="py-12 text-center text-neutral-500">{empty}</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((f) => (
        <li key={f.sku}>
          <Link href={`/${site}/fabrics/${encodeURIComponent(f.sku)}`} className="group block">
            <div className="aspect-square overflow-hidden rounded-lg bg-neutral-100">
              {f.coverImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.coverImageUrl} alt={f.name} className="h-full w-full object-cover transition group-hover:scale-105" />
              )}
            </div>
            <p className="mt-2 text-sm font-semibold">{f.name}</p>
            <p className="text-xs text-neutral-500">
              {f.sku} · {f.colors.slice(0, 3).join(", ")}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
