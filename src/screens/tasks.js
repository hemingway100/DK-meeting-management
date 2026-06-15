import { pageHead, priorityTag, statusPill, progressMini } from "../ui.js";
import { icon } from "../icons.js";
import { TASKS, issue, employee, employeeLabel, isOverdue } from "../data.js";

const W = ["일", "월", "화", "수", "목", "금", "토"];
const wd = (iso) => W[new Date(iso + "T00:00:00").getDay()];

let q = "";
let st = "전체";

export function render({ state }) {
  let list = TASKS.slice();
  if (state.divisionId) list = list.filter((t) => employee(t.assigneeId)?.divisionId === state.divisionId);
  if (st !== "전체") list = list.filter((t) => t.status === st);
  if (q) list = list.filter((t) => t.title.includes(q));
  const opts = ["전체", "대기중", "진행중", "검토중", "완료", "보류"].map((s) => `<option ${s === st ? "selected" : ""}>${s}</option>`).join("");
  const rows = list
    .map((t) => {
      const i = issue(t.issueId);
      const od = isOverdue(t);
      const due = `<span style="${od ? "color:#ef4444;font-weight:700" : ""}">${t.due.slice(5)} (${wd(t.due)})</span>`;
      return `<tr><td class="name">${t.title}</td><td class="muted">${i ? i.title : "—"}</td><td>${employeeLabel(t.assigneeId)}</td><td>${due}</td><td>${priorityTag(t.priority)}</td><td>${progressMini(t.progress)}</td><td>${statusPill(t.status)}</td></tr>`;
    })
    .join("");
  return (
    pageHead({ title: "업무 목록", sub: "전체 업무 태스크" }) +
    `<div class="filterbar"><select class="sel" id="fst">${opts}</select><span class="searchbox">${icon("search", 16)}<input id="fq" placeholder="업무명 검색" value="${q}"></span></div>
    <div class="card"><table class="table">
      <thead><tr><th>업무명</th><th>관련 이슈</th><th>담당자</th><th>마감일</th><th>우선순위</th><th>진행률</th><th>상태</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="7" class="empty">업무가 없습니다.</td></tr>`}</tbody>
    </table></div>`
  );
}

export function mount(view, { rerender }) {
  view.querySelector("#fst")?.addEventListener("change", (e) => { st = e.target.value; rerender(); });
  const inp = view.querySelector("#fq");
  if (inp) {
    inp.addEventListener("input", (e) => { q = e.target.value; });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") rerender(); });
    inp.addEventListener("blur", () => rerender());
  }
}
