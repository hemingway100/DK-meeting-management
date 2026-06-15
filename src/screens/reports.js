import { pageHead } from "../ui.js";
import { icon } from "../icons.js";
import { MEETINGS, ISSUES, TASKS, isOverdue } from "../data.js";

export function render() {
  const kpi = [
    ["총 회의", MEETINGS.length, "kpi--blue", "calendar"],
    ["총 이슈", ISSUES.length, "kpi--green", "alert"],
    ["총 업무", TASKS.length, "kpi--violet", "task"],
    ["지연 업무", TASKS.filter(isOverdue).length, "kpi--amber", "clock"],
  ]
    .map(
      ([l, v, c, ic]) => `<div class="kpi ${c}"><div class="kpi__top"><span class="kpi__label">${l}</span><span class="kpi__icon">${icon(ic, 22)}</span></div><div class="kpi__value tnum">${v}<small>건</small></div></div>`
    )
    .join("");
  const link = (href, title, desc) =>
    `<a class="card" href="${href}" style="display:block">
      <div class="card__head"><h3>${title}</h3><span class="card__more">열기 ${icon("chevronRight", 14)}</span></div>
      <div class="card__body muted">${desc}</div>
    </a>`;
  return (
    pageHead({ title: "보고서", sub: "주간 종합 리포트" }) +
    `<div class="kpi-grid">${kpi}</div>
    <div class="grid-2">
      ${link("#/issue-report", "이슈 리포트", "본부·우선순위별 핵심이슈 분포와 해결률을 확인합니다.")}
      ${link("#/task-report", "업무 리포트", "본부별 진행률, 상태 분포, 담당자별 업무 현황을 확인합니다.")}
    </div>`
  );
}
