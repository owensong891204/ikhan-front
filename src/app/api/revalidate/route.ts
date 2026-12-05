import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

const TAGS = new Set(["materials", "fabrics", "inbounds", "site-content", "media"]);

/** CMS 에서 저장 후 호출: POST /api/revalidate  { "tags": ["fabrics"] }  (헤더 x-revalidate-secret) */
export async function POST(request: NextRequest) {
  if (!process.env.REVALIDATE_SECRET || request.headers.get("x-revalidate-secret") !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as { tags?: string[] };
  const tags = (body.tags ?? []).filter((t) => TAGS.has(t) || t.startsWith("fabric:"));
  tags.forEach((t) => revalidateTag(t, "max"));
  return NextResponse.json({ ok: true, revalidated: tags });
}
