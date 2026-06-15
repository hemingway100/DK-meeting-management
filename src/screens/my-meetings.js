import { pageHead, statusPill } from "../ui.js";
import { MEETINGS, currentUser, divisionName, issuesOfMeeting } from "../data.js";

const W = ["일", "월", "화", "수", "목", "금", "토"];
const wd = (iso) => W[new Date(iso + "T00:00:00").getDay()];

export function render() {
  const me = currentUser().id;
  const list = MEETINGS.filter((m) => m.attendees.includes(me)).sort(
    (a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start)
  );
  const rows = list
    .map(
      (m) => `<div class="mrow">
        <div class="mrow__time"><b>${m.start}</b><span>~ ${m.end}</span></div>
        <div class="mrow__body"><div class="mrow__title">${m.title} <span class="chip">${m.type}</span> ${statusPill(m.status)}</div>
        <div class="mrow__room">${divisionName(m.divisionId)} · ${m.room} · ${m.date.slice(5)} (${wd(m.date)})</div></div>
        <div class="faint" style="font-size:12px">이슈 ${issuesOfMeeting(m.id).length}</div>
      </div>`
    )
    .join("");
  const kpi = `<div class="kpi-grid" style="grid-template-columns:repeat(2,1fr);max-width:520px">
    <div class="kpi kpi--blue"><div class="kpi__top"><span class="kpi__label">이번주 내 회의</span></div><div class="kpi__value tnum">${list.length}<small>건</small></div></div>
    <div class="kpi kpi--violet"><div class="kpi__top"><span class="kpi__label">예정</span></div><div class="kpi__value tnum">${list.filter((m) => m.status === "예정").length}<small>건</small></div></div>
  </div>`;
  return (
    pageHead({ title: "내 회의", sub: "내가 참석하는 회의" }) +
    kpi +
    `<div class="card"><div class="card__body" style="padding-top:8px;padding-bottom:8px">${rows || '<div class="empty">참석 회의가 없습니다.</div>'}</div></div>`
  );
}
