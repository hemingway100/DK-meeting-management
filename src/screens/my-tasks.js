import { pageHead, priorityTag, statusPill } from "../ui.js";
import { currentUser, issue, orgPath, employeeLabel, tasksOf, isOverdue } from "../data.js";

const W = ["일", "월", "화", "수", "목", "금", "토"];
const wd = (iso) => W[new Date(iso + "T00:00:00").getDay()];
const TABS = ["전체", "진행중", "검토중", "대기중", "완료", "보류"];
let tab = "전체";

export function render() {
  const mine = tasksOf(currentUser().id);
  const cnt = (s) => (s === "전체" ? mine.length : mine.filter((t) => t.status === s).length);
  const tabs = TABS.map((s) => `<button class="tab ${s === tab ? "active" : ""}" data-tt="${s}">${s} <span class="tab__count">${cnt(s)}</span></button>`).join("");
  const list = tab === "전체" ? mine : mine.filter((t) => t.status === tab);
  const rows = list
    .map((t) => {
      const i = issue(t.issueId);
      const od = isOverdue(t);
      return `<tr><td class="name">${t.title}</td><td class="muted">${i ? i.title : "—"}</td><td class="muted">${i ? orgPath(i.divisionId, i.deptId) : "—"}</td><td><span style="${od ? "color:#ef4444;font-weight:700" : ""}">${t.due.slice(5)} (${wd(t.due)})</span></td><td>${priorityTag(t.priority)}</td><td>${statusPill(t.status)}</td></tr>`;
    })
    .join("");
  return (
    pageHead({ title: "내 업무", sub: employeeLabel(currentUser().id) }) +
    `<div class="card"><div class="tabs">${tabs}</div>
      <table class="table">
        <thead><tr><th>업무명</th><th>관련 이슈</th><th>담당 조직</th><th>마감일</th><th>우선순위</th><th>상태</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" class="empty">업무가 없습니다.</td></tr>`}</tbody>
      </table></div>`
  );
}

export function mount(view, { rerender }) {
  view.querySelectorAll("[data-tt]").forEach((b) => b.addEventListener("click", () => { tab = b.getAttribute("data-tt"); rerender(); }));
}
