# ikhan-front

익한무역 방문자용 사이트. Next.js 앱 하나가 도메인에 따라 두 사이트를 보여준다.

| 경로 | 사이트 | 언어 | 연락 수단 |
| --- | --- | --- | --- |
| `/kr/...` | 국내 쇼룸 (기본 도메인) | 한국어 | 카카오톡 채널, 전화 |
| `/global/...` | 해외 바이어 사이트 (`EXPORT_HOSTS` 도메인) | 영어 | 샘플 요청 폼, WhatsApp, 이메일 |

`src/proxy.ts` 가 접속 도메인을 보고 `/kr` 또는 `/global` 로 연결한다. 개발 중에는 http://localhost:3000/global 로 영문 사이트를 볼 수 있다.

## 실행

```bash
cp .env.example .env.local   # API_URL 등 설정
npm install
npm run dev
```

데이터는 [ikhan-api](../ikhan-api) 의 공개 API(`/v1/...`)에서 가져온다. API 가 꺼져 있어도 페이지는 빈 상태로 열린다.

## 화면

- `/` 홈: 히어로, (해외) 규모 수치, 소재별 바로가기, (국내) 이번 주 입고, 최신 원단, (해외) 창고 사진·영상
- `/fabrics` 소재별 갤러리 (`?material=ITY`)
- `/fabrics/[sku]` 품목 상세: 사진, 스펙표, 문의·샘플 요청 폼
- `/contact` 상담·샘플 요청 폼

## 캐시

API 응답은 `use cache` + `cacheLife("minutes")` 로 캐시한다. CMS 에서 저장한 뒤 바로 반영하려면:

```
POST /api/revalidate
x-revalidate-secret: <REVALIDATE_SECRET>
{ "tags": ["fabrics", "inbounds"] }
```

## 할 일

- [ ] 디자인 (로고, 색, 사진 레이아웃)
- [ ] 회사 소개 페이지 (해외)
- [ ] 페이지네이션, 색상 필터
- [ ] sitemap.xml, OG 이미지
