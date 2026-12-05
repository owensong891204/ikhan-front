import { NextResponse, type NextRequest } from "next/server";

/**
 * 도메인으로 사이트를 나눈다.
 *  - EXPORT_HOSTS 에 있는 도메인 (예: ikhantrading.com) → /global/... (영문 바이어 사이트)
 *  - 그 외 (예: ikhan.co.kr, localhost) → /kr/... (국내 쇼룸)
 * 개발 중에는 http://localhost:3000/global 로 영문 사이트를 바로 볼 수 있다.
 */
const EXPORT_HOSTS = (process.env.EXPORT_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/kr" || pathname.startsWith("/kr/") || pathname === "/global" || pathname.startsWith("/global/")) {
    return NextResponse.next();
  }
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const site = EXPORT_HOSTS.includes(host) ? "global" : "kr";
  const url = request.nextUrl.clone();
  url.pathname = `/${site}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
};
