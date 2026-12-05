import { getDict } from "@/lib/dict";
import { CONTACT, type SiteKey } from "@/lib/sites";

/** 화면 아래 고정 연락 버튼: 국내는 카카오톡·전화, 해외는 WhatsApp·이메일. */
export function ContactDock({ site }: { site: SiteKey }) {
  const t = getDict(site);
  const primary =
    site === "global"
      ? { href: `https://wa.me/${CONTACT.whatsapp}`, label: t.contact.kakao, cls: "bg-green-600" }
      : { href: CONTACT.kakaoChannelUrl, label: t.contact.kakao, cls: "bg-yellow-400 text-neutral-900" };
  const secondary =
    site === "global"
      ? { href: `mailto:${CONTACT.email}`, label: t.contact.call }
      : { href: `tel:${CONTACT.phone}`, label: t.contact.call };
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 flex gap-2 border-t border-neutral-200 bg-white/95 p-3 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:rounded-xl sm:border">
      <a href={primary.href} target="_blank" rel="noopener" className={`flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold text-white ${primary.cls}`}>
        {primary.label}
      </a>
      <a href={secondary.href} className="flex-1 rounded-lg border border-neutral-300 px-4 py-2 text-center text-sm font-semibold">
        {secondary.label}
      </a>
    </div>
  );
}
