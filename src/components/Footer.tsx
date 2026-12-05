import { CONTACT, SITES, type SiteKey } from "@/lib/sites";

export function Footer({ site }: { site: SiteKey }) {
  return (
    <footer className="border-t border-neutral-200 py-10 text-sm text-neutral-500">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-semibold text-neutral-700">{SITES[site].name}</p>
        <p>
          {site === "global" ? `WhatsApp +${CONTACT.whatsapp} · ${CONTACT.email}` : `전화 ${CONTACT.phone} · ${CONTACT.email}`}
        </p>
      </div>
    </footer>
  );
}
