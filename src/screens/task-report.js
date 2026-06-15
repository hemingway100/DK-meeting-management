import { pageHead, progressMini } from "../ui.js";
import { TASKS, EMPLOYEES, DIVISION_PROGRESS, divisionName, employeeLabel, employee, isOverdue, filterByDivision } from "../data.js";

export function render({ state }) {
  let list = TASKS.slice();
  if (state.divisionId) list = list.filter((t) => employee(t.assigneeId)?.divisionId === state.divisionId);
  const total = list.length;
  const inprog = list.filter((t) => t.status === "진행중").length;
  const delayed = list.filter(isOverdue).length;
  const done = list.filter((t) => t.status === "완료").length;
  const rate = total ? Math.round((done / total) * 100) : 0;
  const kpi = [
    ["총 업무", total, "kpi--blue"],
    ["진행중", inprog, "kpi--amber"],
    ["지연", delayed, "kpi--green"],
    ["완료율", rate + "%", "kpi--violet"],
  ]
    .map(([l, v, c]) => `<div class="kpi ${c}"><div class="kpi__top"><span class="kpi__label">${l}</span></div><div class="kpi__value tnum">${v}</div></div>`)
    .join("");

  const divP = filterByDivision(DIVISION_PROGRESS, state.divisionId)
    .map((p) => `<div class="prog"><span class="prog__label">${divisionName(p.divisionId)}</span><span class="prog__track"><span class="prog__fill" style="width:${p.pct}%"></span></span><span class="prog__pct tnum">${p.pct}%</span></div>`)
    .join("");

  const ST = ["대기중", "진행중", "검토중", "완료", "보류"];
  const maxS = Math.max(1, ...ST.map((s) => list.filter((t) => t.status === s).length));
  const stBars = ST.map((s) => {
    const n = list.filter((t) => t.status === s).length;
    return `<div class="prog"><span class="prog__label">${s}</span><span class="prog__track"><span class="prog__fill" style="width:${(n / maxS) * 100}%"></span></span><span class="prog__pct tnum">${n}</span></div>`;
  }).join("");

  const emps = EMPLOYEES.filter((e) => !state.divisionId || e.divisionId === state.divisionId)
    .map((e) => ({ e, ts: list.filter((t) => t.assigneeId === e.id) }))
    .filter((x) => x.ts.length);
  const empRows = emps
    .map(({ e, ts }) => {
      const ip = ts.filter((t) => t.status === "진행중").length;
      const dn = ts.filter((t) => t.status === "완료").length;
      const dl = ts.filter(isOverdue).length;
      const avg = Math.round(ts.reduce((s, t) => s + t.progress, 0) / ts.length);
      return `<tr><td>${employeeLabel(e.id)}</td><td class="tnum">${ip}</td><td class="tnum">${dn}</td><td class="tnum" style="${dl ? "color:#ef4444;font-weight:700" : ""}">${dl}</td><td>${progressMini(avg)}</td></tr>`;
    })
    .join("");

  return (
    pageHead({ title: "업무 리포트", sub: "업무 진행 현황 분석" }) +
    `<div class="kpi-grid">${kpi}</div>
    <div class="grid-2">
      <div class="card"><div class="card__head"><h3>본부별 진행률</h3></div><div class="card__body">${divP}</div></div>
      <div class="card"><div class="card__head"><h3>상태 분포</h3></div><div class="card__body">${stBars}</div></div>
    </div>
    <div class="card"><div class="card__head"><h3>담당자별 업무</h3></div>
      <table class="table"><thead><tr><th>담당자</th><th>진행중</th><th>완료</th><th>지연</th><th>평균 진행률</th></tr></thead>
      <tbody>${empRows || `<tr><td colspan="5" class="empty">데이터 없음</td></tr>`}</tbody></table>
    </div>`
  );
}
