"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions";
import { getDict } from "@/lib/dict";
import type { SiteKey } from "@/lib/sites";

const input = "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm";

export function InquiryForm({ site, fabricSku }: { site: SiteKey; fabricSku?: string }) {
  const t = getDict(site).form;
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  if (state.status === "done") {
    return <p className="rounded-lg bg-green-50 p-4 text-sm text-green-800">{t.done}</p>;
  }
  const global = site === "global";
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="site" value={site} />
      {fabricSku && <input type="hidden" name="fabricSku" value={fabricSku} />}
      {/* 스팸봇 차단용 숨김 필드 */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input name="name" required placeholder={t.name} className={input} />
      <input name="company" placeholder={t.company} className={input} />
      {global && <input name="country" placeholder="Country" className={input} />}
      {global ? (
        <input name="whatsapp" placeholder="WhatsApp" className={input} />
      ) : (
        <input name="phone" type="tel" placeholder={t.phone} className={input} />
      )}
      <input name="email" type="email" placeholder={t.email} className={input} />
      <input name="quantity" placeholder={t.quantity} className={input} />
      {global && <textarea name="shippingAddress" rows={2} placeholder="Sample shipping address" className={input} />}
      <textarea name="message" rows={4} placeholder={t.message} className={input} />
      {state.status === "error" && <p className="text-sm text-red-600">{t.error}</p>}
      <button disabled={pending} className="rounded-lg bg-neutral-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50">
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
