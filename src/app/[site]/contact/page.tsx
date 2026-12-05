import { site as siteParam } from "next/root-params";
import { getDict } from "@/lib/dict";
import { getSite } from "@/lib/sites";
import { InquiryForm } from "@/components/InquiryForm";

export default async function ContactPage() {
  const site = getSite(await siteParam());
  const t = getDict(site.key);
  return (
    <div className="max-w-xl py-10">
      <h1 className="text-2xl font-bold">{t.contact.title}</h1>
      <p className="mt-2 text-neutral-600">{t.contact.lead}</p>
      <div className="mt-8">
        <InquiryForm site={site.key} />
      </div>
    </div>
  );
}
