import { pageHead, priorityTag, statusPill } from "../ui.js";
import { icon } from "../icons.js";
import {
  ISSUES, DIVISIONS, orgPath, deptName, divisionName, meeting,
  employeeLabel, tasksOfIssue, filterByDivision,
} from "../data.js";

let q = "";
let st = "전체";
let view = "목록"; // 목록 | 회의별

function applyFilters(state) {
  let list = filterByDivision(ISSUES, state.divisionId);
  if (st !== "전체") list = list.filter((i) => i.status === st);
  if (q) list = list.filter((i) => i.title.includes(q));
  return list;
}

function tableView(list) {
  const rows = list
    .map(
      (i) => `<tr>
        <td>${priorityTag(i.priority)}</td>
        <td class="name">${i.title}</td>
        <td class="muted">${orgPath(i.divisionId, i.deptId)}</td>
        <td class="muted">${meeting(i.meetingId)?.title ?? "—"}</td>
        <td class="muted">${employeeLabel(i.reporterId)}</td>
        <td class="tnum">${tasksOfIssue(i.id).length}건</td>
        <td>${statusPill(i.status)}</td>
      </tr>`
    )
    .join("");
  return `<div class="card"><table class="table">
    <thead><tr><th>우선순위</th><th>제목</th><th>본부/부서</th><th>보고 회의</th><th>보고자</th><th>태스크</th><th>상태</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="7" class="empty">이슈가 없습니다.</td></tr>`}</tbody>
  </table></div>`;
}

// 본부별 → 회의(날짜)별 그룹
function groupedView(list, divisionId) {
  const divs = divisionId ? DIVISIONS.filter((d) => d.id === divisionId) : DIVISIONS;
  const cards = divs
    .map((d) => {
      const dIssues = list.filter((i) => i.divisionId === d.id);
      if (!dIssues.length) return "";
      const mids = [...new Set(dIssues.map((i) => i.meetingId))];
      const groups = mids
        .map((mid) => ({ m: meeting(mid), issues: dIssues.filter((i) => i.meetingId === mid) }))
        .sort((a, b) => (b.m?.date ?? "").localeCompare(a.m?.date ?? ""));
      const inner = groups
        .map(
          (g) => `<div style="margin-bottom:6px">
            <div class="mgroup">${icon("calendar", 14)} <span class="date">${g.m ? g.m.date.slice(5) : "미지정"}</span> · ${g.m ? g.m.title : "회의 미지정"} <span class="muted">(${g.issues.length}건)</span></div>
            ${g.issues
              .map(
                (i) => `<div class="irow">${priorityTag(i.priority)}<span class="irow__title">${i.title}</span><span class="irow__org">${i.deptId ? deptName(i.deptId) : "직속"}</span>${statusPill(i.status)}</div>`
              )
              .join("")}
          </div>`
        )
        .join("");
      return `<div class="card" style="margin-bottom:16px">
        <div class="card__head"><h3>${d.name}</h3><span class="muted" style="font-size:12.5px">${dIssues.length}건</span></div>
        <div class="card__body" style="padding-top:4px;padding-bottom:8px">${inner}</div>
      </div>`;
    })
    .join("");
  return cards || '<div class="empty">이슈가 없습니다.</div>';
}

export function render({ state }) {
  const list = applyFilters(state);
  const opts = ["전체", "신규", "진행중", "검토중", "해결", "보류"].map((s) => `<option ${s === st ? "selected" : ""}>${s}</option>`).join("");
  const seg = `<div class="seg">
    <button data-view="목록" class="${view === "목록" ? "on" : ""}">목록</button>
    <button data-view="회의별" class="${view === "회의별" ? "on" : ""}">회의별</button>
  </div>`;
  const content = view === "목록" ? tableView(list) : groupedView(list, state.divisionId);
  return (
    pageHead({ title: "핵심 이슈", sub: "회의에서 도출된 핵심 이슈 관리" }) +
    `<div class="filterbar">${seg}<select class="sel" id="fst">${opts}</select><span class="searchbox">${icon("search", 16)}<input id="fq" placeholder="제목 검색" value="${q}"></span></div>` +
    content
  );
}

export function mount(view_, { rerender }) {
  view_.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", () => { view = b.getAttribute("data-view"); rerender(); })
  );
  view_.querySelector("#fst")?.addEventListener("change", (e) => { st = e.target.value; rerender(); });
  const inp = view_.querySelector("#fq");
  if (inp) {
    inp.addEventListener("input", (e) => { q = e.target.value; });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") rerender(); });
    inp.addEventListener("blur", () => rerender());
  }
}
