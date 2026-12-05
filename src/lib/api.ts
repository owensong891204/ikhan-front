import { cacheLife, cacheTag } from "next/cache";
import type { SiteConfig } from "./sites";

const API_URL = process.env.API_URL ?? "http://localhost:8080";

export interface Material {
  code: string;
  name: string;
  description: string | null;
  coverImageUrl: string | null;
}

export interface FabricCard {
  sku: string;
  materialCode: string;
  name: string;
  colors: string[];
  grade: string;
  status: string;
  coverImageUrl: string | null;
}

export interface PublicMedia {
  url: string;
  kind: "IMAGE" | "VIDEO";
  alt: string | null;
}

export interface FabricDetail {
  sku: string;
  materialCode: string;
  name: string;
  description: string | null;
  composition: string | null;
  widthCm: number | null;
  weightGsm: number | null;
  grade: string;
  defectNote: string | null;
  colors: string[];
  moq: string | null;
  priceNote: string | null;
  status: string;
  rollsInStock: number;
  media: PublicMedia[];
}

export interface Inbound {
  id: number;
  arrivedOn: string;
  title: string;
  note: string | null;
  fabrics: { sku: string; name: string }[];
  media: PublicMedia[];
}

export interface Page<T> {
  items: T[];
  page: number;
  size: number;
  total: number;
}

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    // API 가 꺼져 있어도 페이지는 빈 상태로 그린다.
    return fallback;
  }
}

export async function getMaterials(site: SiteConfig) {
  "use cache";
  cacheLife("minutes");
  cacheTag("materials");
  return getJson<Material[]>(`/v1/materials?locale=${site.locale}`, []);
}

export async function getFabrics(site: SiteConfig, opts: { material?: string; page?: number } = {}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("fabrics");
  const q = new URLSearchParams({ site: site.apiSite, locale: site.locale, page: String(opts.page ?? 0) });
  if (opts.material) q.set("material", opts.material);
  return getJson<Page<FabricCard>>(`/v1/fabrics?${q}`, { items: [], page: 0, size: 24, total: 0 });
}

export async function getFabric(site: SiteConfig, sku: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("fabrics", `fabric:${sku}`);
  return getJson<FabricDetail | null>(
    `/v1/fabrics/${encodeURIComponent(sku)}?site=${site.apiSite}&locale=${site.locale}`,
    null,
  );
}

export async function getInbounds(site: SiteConfig, limit = 6) {
  "use cache";
  cacheLife("minutes");
  cacheTag("inbounds");
  return getJson<Inbound[]>(`/v1/inbounds?limit=${limit}&locale=${site.locale}`, []);
}

export async function getSiteContent(site: SiteConfig) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-content");
  return getJson<Record<string, string>>(`/v1/site-content?locale=${site.locale}`, {});
}

export async function getPageMedia(site: SiteConfig, key: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("media");
  return getJson<PublicMedia[]>(`/v1/pages/${key}/media?locale=${site.locale}`, []);
}

export async function postInquiry(body: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/v1/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch {
    return false;
  }
}
