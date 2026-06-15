import { pageHead } from "../ui.js";
import { DIVISIONS, departmentsOf, employeesOf, EMPLOYEES } from "../data.js";

const COLORS = { "d-plan": "#7c3aed", "d-sales": "#2563eb", "d-prod": "#0ea5a4", "d-support": "#f97316" };

export function render() {
  const cards = DIVISIONS.map((d) => {
    const deps = departmentsOf(d.id);
    const body = deps.length
      ? deps
          .map(
            (dep) => `<div class="org__dep"><span class="nm">${dep.name}</span><span class="muted" style="font-size:12.5px">${EMPLOYEES.filter((e) => e.deptId === dep.id).length}명</span></div>`
          )
          .join("")
      : `<div class="org__dep"><span class="nm">직속</span><span class="muted" style="font-size:12.5px">${employeesOf(d.id).length}명</span></div>`;
    return `<div class="org__div">
      <div class="org__divhead" style="background:${COLORS[d.id]}">${d.name} <span class="cnt">${employeesOf(d.id).length}명</span></div>
      ${body}
    </div>`;
  }).join("");
  return pageHead({ title: "조직도", sub: "본부 ▸ 부서 구조" }) + `<div class="org">${cards}</div>`;
}
