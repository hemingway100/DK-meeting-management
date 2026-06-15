import { pageHead, priorityTag, progressMini } from "../ui.js";
import { icon } from "../icons.js";
import { TASKS, issue, employee } from "../data.js";

const COLS = ["대기중", "진행중", "검토중", "완료", "보류"];

export function render({ state }) {
  let list = TASKS.slice();
  if (state.divisionId) list = list.filter((t) => employee(t.assigneeId)?.divisionId === state.divisionId);
  const cols = COLS.map((c) => {
    const items = list.filter((t) => t.status === c);
    const cards =
      items
        .map(
          (t) => `<div class="kcard">
            <div class="kcard__issue">${icon("task", 13)} ${issue(t.issueId)?.title ?? "—"}</div>
            <div class="kcard__title">${t.title}</div>
            ${progressMini(t.progress)}
            <div class="kcard__meta">${priorityTag(t.priority)}<span class="muted" style="font-size:12px">${employee(t.assigneeId)?.name} · ${t.due.slice(5)}</span></div>
          </div>`
        )
        .join("") || `<div class="faint" style="font-size:12px;padding:6px 2px">없음</div>`;
    return `<div class="kcol"><div class="kcol__head">${c}<span class="kcol__count">${items.length}</span></div>${cards}</div>`;
  }).join("");
  return pageHead({ title: "칸반 보드", sub: "상태별 업무 태스크" }) + `<div class="kanban">${cols}</div>`;
}
