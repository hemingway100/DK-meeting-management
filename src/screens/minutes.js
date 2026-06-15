import { pageHead, priorityTag, statusPill } from "../ui.js";
import { MEETINGS, divisionName, issuesOfMeeting, orgPath, filterByDivision } from "../data.js";

export function render({ state }) {
  const list = filterByDivision(MEETINGS, state.divisionId)
    .slice()
    .sort((a, b) => (a.status === "완료" ? 0 : 1) - (b.status === "완료" ? 0 : 1) || b.date.localeCompare(a.date));
  const cards = list
    .map((m) => {
      const issues = issuesOfMeeting(m.id);
      const body = issues.length
        ? issues
            .map(
              (i) => `<div class="irow">${priorityTag(i.priority)}<span class="irow__title">${i.title}</span><span class="irow__org">${orgPath(i.divisionId, i.deptId)}</span>${statusPill(i.status)}</div>`
            )
            .join("")
        : `<div class="muted" style="padding:10px 0">기록된 핵심이슈 없음</div>`;
      return `<div class="card" style="margin-bottom:16px">
        <div class="card__head"><h3>${divisionName(m.divisionId)} · ${m.title}</h3><span class="muted" style="font-size:12.5px">${m.date} ${m.start} · ${m.room}</span></div>
        <div class="card__body" style="padding-top:6px;padding-bottom:6px">${body}</div>
      </div>`;
    })
    .join("");
  return pageHead({ title: "회의록", sub: "회의에서 기록된 핵심이슈" }) + (cards || '<div class="empty">회의록이 없습니다.</div>');
}
