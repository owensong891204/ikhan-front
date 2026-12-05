export type SiteKey = "kr" | "global";

export interface SiteConfig {
  key: SiteKey;
  /** API 의 site 파라미터 값 */
  apiSite: "DOMESTIC" | "EXPORT";
  locale: "ko" | "en";
  name: string;
}

export const SITES: Record<SiteKey, SiteConfig> = {
  kr: { key: "kr", apiSite: "DOMESTIC", locale: "ko", name: "익한무역" },
  global: { key: "global", apiSite: "EXPORT", locale: "en", name: "IKHAN TRADING" },
};

export function isSiteKey(value: string): value is SiteKey {
  return value === "kr" || value === "global";
}

export function getSite(value: string): SiteConfig {
  return isSiteKey(value) ? SITES[value] : SITES.kr;
}

/** 연락처: 실제 값은 환경변수로 넣는다. */
export const CONTACT = {
  phone: process.env.NEXT_PUBLIC_PHONE ?? "02-000-0000",
  kakaoChannelUrl: process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL ?? "https://pf.kakao.com/",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "820000000000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "sales@example.com",
};
