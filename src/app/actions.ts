"use server";

import { postInquiry } from "@/lib/api";
import { isSiteKey, SITES } from "@/lib/sites";

export type InquiryState = { status: "idle" | "done" | "error" };

export async function submitInquiry(_prev: InquiryState, form: FormData): Promise<InquiryState> {
  const siteKey = String(form.get("site") ?? "");
  if (!isSiteKey(siteKey)) return { status: "error" };
  const site = SITES[siteKey];
  const get = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" && v.trim() ? v.trim() : undefined;
  };
  const ok = await postInquiry({
    site: site.apiSite,
    type: site.key === "global" ? "SAMPLE" : "CONSULT",
    name: get("name"),
    company: get("company"),
    country: get("country"),
    email: get("email"),
    phone: get("phone"),
    whatsapp: get("whatsapp"),
    message: get("message"),
    quantity: get("quantity"),
    fabricSkus: get("fabricSku"),
    shippingAddress: get("shippingAddress"),
    website: get("website"),
  });
  return { status: ok ? "done" : "error" };
}
