import { pageHead } from "../ui.js";
import { icon } from "../icons.js";

const ITEMS = [
  ["calendar", "#2563eb", "오늘 09:00 영업본부 주간회의가 예정되어 있습니다.", "방금 전"],
  ["alert", "#16a34a", "신규 핵심이슈 'QA 불량률 증가'가 등록되었습니다.", "30분 전"],
  ["clock", "#f97316", "박영희 과장의 '해외거래처 발주서 확인' 업무가 6일 지연되었습니다.", "1시간 전"],
  ["task", "#7c3aed", "'발주서 작성 및 발송' 업무 진행률이 60%로 업데이트되었습니다.", "2시간 전"],
  ["calendar", "#2563eb", "기획조정실 주간회의(11:00)에 초대되었습니다.", "3시간 전"],
  ["alert", "#16a34a", "'해외 거래처 납기 지연' 이슈가 진행중으로 변경되었습니다.", "오늘"],
  ["task", "#7c3aed", "이민수 대리가 '생산 라인 개선안 검토'를 검토중으로 변경했습니다.", "어제"],
  ["clock", "#f97316", "'월간 재무 보고서 작성' 마감이 임박했습니다.", "어제"],
  ["bell", "#64748b", "최지연 과장이 지원본부 회의록을 공유했습니다.", "어제"],
  ["calendar", "#2563eb", "생산본부 주간회의(14:00) 장소가 대회의실 B로 변경되었습니다.", "2일 전"],
  ["alert", "#16a34a", "신규 핵심이슈 'SCM 재고 부족'이 등록되었습니다.", "2일 전"],
  ["task", "#7c3aed", "신규 업무 '안전재고 기준 재산정'이 배정되었습니다.", "3일 전"],
];

export function render() {
  const rows = ITEMS.map(
    ([ic, col, text, time]) => `<div class="mrow">
      <span style="width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:${col}1a;color:${col};flex:none">${icon(ic, 18)}</span>
      <div class="mrow__body"><div style="color:var(--c-head)">${text}</div></div>
      <span class="faint" style="font-size:12px;white-space:nowrap">${time}</span>
    </div>`
  ).join("");
  return pageHead({ title: "알림", sub: "최근 알림 12건" }) + `<div class="card"><div class="card__body" style="padding-top:6px;padding-bottom:6px">${rows}</div></div>`;
}
