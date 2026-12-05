import type { SiteKey } from "./sites";

/** 화면 고정 문구. 운영 중 바꾸는 문구(히어로, 규모 수치)는 API site-content 로 관리한다. */
const ko = {
  nav: { home: "홈", fabrics: "원단 보기", contact: "상담 문의" },
  hero: {
    title: "필요한 원단, 롤 단위로 바로 출고",
    subtitle: "ITY · 실크 · 면 등 B급 원단 대량 보유. 매주 새로 입고됩니다.",
    cta: "원단 둘러보기",
  },
  materials: "소재별 원단",
  inbounds: "이번 주 입고",
  allFabrics: "전체 원단",
  noItems: "등록된 원단이 없습니다.",
  spec: {
    composition: "혼용률",
    width: "폭",
    weight: "중량",
    grade: "등급",
    defect: "B급 사유",
    colors: "색상",
    moq: "최소 주문",
    price: "가격",
    stock: "현재 재고",
    rolls: "롤",
    priceDefault: "문의",
  },
  contact: {
    title: "상담 문의",
    lead: "카카오톡이나 전화가 가장 빠릅니다. 아래 양식으로 남기셔도 연락드립니다.",
    kakao: "카카오톡 상담",
    call: "전화 걸기",
  },
  form: {
    name: "성함",
    company: "상호",
    phone: "연락처",
    email: "이메일",
    message: "문의 내용",
    quantity: "필요 수량",
    submit: "문의 보내기",
    sending: "보내는 중...",
    done: "접수되었습니다. 곧 연락드리겠습니다.",
    error: "전송에 실패했습니다. 전화나 카카오톡으로 연락 부탁드립니다.",
  },
};

const en: typeof ko = {
  nav: { home: "Home", fabrics: "Fabrics", contact: "Request a sample" },
  hero: {
    title: "Korean fabric stock, shipped by the container",
    subtitle: "ITY, silk, cotton and more on rolls. New stock every week, weekly containers to Southeast Asia.",
    cta: "Browse fabrics",
  },
  materials: "Materials",
  inbounds: "New arrivals",
  allFabrics: "All fabrics",
  noItems: "No fabrics yet.",
  spec: {
    composition: "Composition",
    width: "Width",
    weight: "Weight",
    grade: "Grade",
    defect: "Grade note",
    colors: "Colors",
    moq: "MOQ",
    price: "Price",
    stock: "In stock",
    rolls: "rolls",
    priceDefault: "On request",
  },
  contact: {
    title: "Request a sample or quote",
    lead: "Tell us what you need. We reply within one business day, or message us on WhatsApp.",
    kakao: "WhatsApp",
    call: "Email us",
  },
  form: {
    name: "Name",
    company: "Company",
    phone: "Phone",
    email: "Email",
    message: "Message",
    quantity: "Quantity needed",
    submit: "Send request",
    sending: "Sending...",
    done: "Thank you. We will contact you shortly.",
    error: "Could not send. Please contact us on WhatsApp or by email.",
  },
};

export type Dict = typeof ko;

export function getDict(site: SiteKey): Dict {
  return site === "global" ? en : ko;
}
