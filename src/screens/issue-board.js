import { pageHead, priorityTag } from "../ui.js";
import { icon } from "../icons.js";
import { ISSUES, orgPath, tasksOfIssue, filterByDivision } from "../data.js";

const COLS = ["신규", "진행중", "검토중", "해결", "보류"];

export function render({ state }) {
  const list = filterByDivision(ISSUES, state.divisionId);
  const cols = COLS.map((c) => {
    const items = list.filter((i) => i.status === c);
    const cards =
      items
        .map(
          (i) => `<div class="kcard">
            <div class="kcard__issue">${icon("clock", 13)} ${orgPath(i.divisionId, i.deptId)}</div>
            <div class="kcard__title">${i.title}</div>
            <div class="kcard__meta">${priorityTag(i.priority)}<span class="muted" style="font-size:12px">태스크 ${tasksOfIssue(i.id).length}</span></div>
          </div>`
        )
        .join("") || `<div class="faint" style="font-size:12px;padding:6px 2px">없음</div>`;
    return `<div class="kcol"><div class="kcol__head">${c}<span class="kcol__count">${items.length}</span></div>${cards}</div>`;
  }).join("");
  return pageHead({ title: "이슈 보드", sub: "상태별 핵심이슈 칸반" }) + `<div class="kanban">${cols}</div>`;
}
