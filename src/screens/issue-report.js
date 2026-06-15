import { pageHead } from "../ui.js";
import { ISSUES, DIVISIONS, filterByDivision } from "../data.js";

function bar(label, n, max) {
  return `<div class="prog"><span class="prog__label" style="width:110px">${label}</span><span class="prog__track"><span class="prog__fill" style="width:${(n / max) * 100}%"></span></span><span class="prog__pct tnum">${n}</span></div>`;
}

export function render({ state }) {
  const list = filterByDivision(ISSUES, state.divisionId);
  const total = list.length;
  const urgent = list.filter((i) => i.priority === "긴급" || i.priority === "높음").length;
  const solved = list.filter((i) => i.status === "해결").length;
  const rate = total ? Math.round((solved / total) * 100) : 0;
  const kpi = [
    ["총 이슈", total, "kpi--blue"],
    ["긴급·높음", urgent, "kpi--amber"],
    ["해결", solved, "kpi--green"],
    ["해결률", rate + "%", "kpi--violet"],
  ]
    .map(([l, v, c]) => `<div class="kpi ${c}"><div class="kpi__top"><span class="kpi__label">${l}</span></div><div class="kpi__value tnum">${v}</div></div>`)
    .join("");

  const byDiv = DIVISIONS.map((d) => ({ name: d.name, n: list.filter((i) => i.divisionId === d.id).length }));
  const maxD = Math.max(1, ...byDiv.map((x) => x.n));
  const divBars = byDiv.map((x) => bar(x.name, x.n, maxD)).join("");

  const PR = ["긴급", "높음", "보통", "낮음"];
  const byPr = PR.map((p) => ({ name: p, n: list.filter((i) => i.priority === p).length }));
  const maxP = Math.max(1, ...byPr.map((x) => x.n));
  const prBars = byPr.map((x) => bar(x.name, x.n, maxP)).join("");

  return (
    pageHead({ title: "이슈 리포트", sub: "핵심이슈 분포 분석" }) +
    `<div class="kpi-grid">${kpi}</div>
    <div class="grid-2">
      <div class="card"><div class="card__head"><h3>본부별 이슈</h3></div><div class="card__body">${divBars}</div></div>
      <div class="card"><div class="card__head"><h3>우선순위 분포</h3></div><div class="card__body">${prBars}</div></div>
    </div>`
  );
}
