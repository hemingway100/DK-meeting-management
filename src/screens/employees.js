import { pageHead } from "../ui.js";
import { icon } from "../icons.js";
import { EMPLOYEES, divisionName, deptName, tasksOf, filterByDivision } from "../data.js";

let q = "";

export function render({ state }) {
  let list = filterByDivision(EMPLOYEES, state.divisionId);
  if (q) list = list.filter((e) => e.name.includes(q));
  const rows = list
    .map(
      (e) => `<tr>
        <td class="name">${e.name} <span class="muted" style="font-weight:500">${e.title}</span></td>
        <td>${divisionName(e.divisionId)}</td>
        <td class="muted">${e.deptId ? deptName(e.deptId) : "직속"}</td>
        <td class="tnum">${tasksOf(e.id).length}건</td>
        <td class="muted">${e.email ?? "—"}</td>
      </tr>`
    )
    .join("");
  return (
    pageHead({ title: "직원 관리", sub: "임직원 목록" }) +
    `<div class="filterbar"><span class="searchbox">${icon("search", 16)}<input id="fq" placeholder="이름 검색" value="${q}"></span></div>
    <div class="card"><table class="table">
      <thead><tr><th>이름</th><th>본부</th><th>부서</th><th>담당 업무</th><th>이메일</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="5" class="empty">직원이 없습니다.</td></tr>`}</tbody>
    </table></div>`
  );
}

export function mount(view, { rerender }) {
  const inp = view.querySelector("#fq");
  if (inp) {
    inp.addEventListener("input", (e) => { q = e.target.value; });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") rerender(); });
    inp.addEventListener("blur", () => rerender());
  }
}
