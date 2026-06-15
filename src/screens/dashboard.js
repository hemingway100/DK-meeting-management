import { icon } from "../icons.js";
import { statusPill, priorityTag } from "../ui.js";
import {
  KPIS, TODAY, MEETINGS, ISSUES, TASKS,
  meetingsOn, issuesOfMeeting, employee, employeeLabel,
  orgPath, isOverdue, dPlus, currentUser, filterByDivision,
  directivesForDivision, directiveTarget,
} from "../data.js";

const confirmedDirectives = new Set();

function directivesCard(divisionId) {
  const list = directivesForDivision(divisionId);
  const pending = list.filter((d) => !confirmedDirectives.has(d.id)).length;
  const rows = list
    .map((d) => {
      const done = confirmedDirectives.has(d.id);
      return `<div class="dir-row ${done ? "done" : ""}">
        <button class="dir-check ${done ? "on" : ""}" data-dir="${d.id}" title="확인">${icon("check", 14)}</button>
        ${priorityTag(d.priority)}
        <span class="dir-row__title">${d.title}</span>
        <span class="chip">${directiveTarget(d)}</span>
        <span class="muted" style="font-size:12.5px;white-space:nowrap">~${d.due.slice(5)}</span>
      </div>`;
    })
    .join("");
  return `<div class="card section-gap">
    <div class="card__head">
      <h3>대표 지시사항 ${pending ? `<span class="pill pill--red" style="margin-left:6px">미확인 ${pending}</span>` : `<span class="pill pill--green" style="margin-left:6px">전체 확인</span>`}</h3>
      <span class="card__more">대표이사 지시 ${list.length}건</span>
    </div>
    <div class="card__body" style="padding-top:6px;padding-bottom:6px">${rows || '<div class="empty">지시사항이 없습니다.</div>'}</div>
  </div>`;
}

function kpiCards() {
  const c = [
    { v: KPIS.activeTasks.value, l: "진행중 업무", d: KPIS.activeTasks.deltaText, ic: "briefcase", cls: "kpi--blue", unit: "건" },
    { v: KPIS.delayedTasks.value, l: "지연 업무", d: KPIS.delayedTasks.deltaText, ic: "clock", cls: "kpi--amber", unit: "건" },
    { v: KPIS.keyIssues.value, l: "핵심 이슈", d: KPIS.keyIssues.deltaText, ic: "alert", cls: "kpi--green", unit: "건" },
    { v: KPIS.weekMeetings.value, l: "금주 회의", d: KPIS.weekMeetings.deltaText, ic: "calendar", cls: "kpi--violet", unit: "건" },
  ];
  return `<div class="kpi-grid">${c
    .map(
      (k) => `<div class="kpi ${k.cls}">
        <div class="kpi__top"><span class="kpi__label">${k.l}</span><span class="kpi__icon">${icon(k.ic, 22)}</span></div>
        <div class="kpi__value tnum">${k.v}<small>${k.unit}</small></div>
        <div class="kpi__delta">${k.d}</div>
      </div>`
    )
    .join("")}</div>`;
}

function todayMeetingsCard(divisionId) {
  const list = filterByDivision(meetingsOn(TODAY), divisionId);
  const body = list.length
    ? list
        .map(
          (m) => `<div class="mrow">
            <div class="mrow__time"><b>${m.start}</b><span>~ ${m.end}</span></div>
            <div class="mrow__body">
              <div class="mrow__title">${m.title} <span class="chip">${m.type}</span></div>
              <div class="mrow__room">${m.room}</div>
            </div>
            <span class="chip chip--attend">참석 예정</span>
          </div>`
        )
        .join("")
    : `<div class="empty">오늘 예정된 회의가 없습니다.</div>`;
  return `<div class="card">
    <div class="card__head"><h3>오늘 예정 회의</h3><a class="card__more" href="#/meetings">더보기 ${icon("chevronRight", 14)}</a></div>
    <div class="card__body" style="padding-top:6px;padding-bottom:6px">${body}</div>
  </div>`;
}

function recentIssuesCard(divisionId) {
  const list = filterByDivision([...ISSUES].sort((a, b) => b.createdDate.localeCompare(a.createdDate)), divisionId).slice(0, 4);
  const body = list
    .map(
      (i) => `<div class="irow">
        ${priorityTag(i.priority)}
        <span class="irow__title">${i.title}</span>
        <span class="irow__org">${orgPath(i.divisionId, i.deptId)}</span>
        ${statusPill(i.status)}
      </div>`
    )
    .join("");
  return `<div class="card">
    <div class="card__head"><h3>최근 등록된 핵심 이슈</h3><a class="card__more" href="#/issues">더보기 ${icon("chevronRight", 14)}</a></div>
    <div class="card__body" style="padding-top:6px;padding-bottom:6px">${body}</div>
  </div>`;
}

function delayedTasksCard(divisionId) {
  let list = TASKS.filter(isOverdue);
  if (divisionId) list = list.filter((t) => employee(t.assigneeId)?.divisionId === divisionId);
  list = list.sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const body = list.length
    ? list
        .map((t) => {
          const md = t.due.slice(5).replace("-", "/");
          return `<div class="drow">
            <span class="drow__date">${md}</span>
            <div class="drow__body"><div class="drow__title">${t.title}</div><div class="drow__who">${employeeLabel(t.assigneeId)}</div></div>
            <span class="drow__dplus">D+${dPlus(t.due)}</span>
          </div>`;
        })
        .join("")
    : `<div class="empty">지연된 업무가 없습니다.</div>`;
  return `<div class="card">
    <div class="card__head"><h3>지연 업무 (마감일 초과)</h3><a class="card__more" href="#/tasks">더보기 ${icon("chevronRight", 14)}</a></div>
    <div class="card__body" style="padding-top:6px;padding-bottom:6px">${body}</div>
  </div>`;
}

function weekday(iso) {
  const w = ["일", "월", "화", "수", "목", "금", "토"];
  return w[new Date(iso + "T00:00:00").getDay()];
}

export function render({ state }) {
  const me = currentUser();
  const right = `
    <span class="datechip">${icon("calendar", 16)} ${TODAY} (${weekday(TODAY)})</span>
    <span class="btn-group">
      <button class="btn btn--primary">${icon("plus", 16)} 새로 만들기</button>
      <button class="btn btn--primary btn--split">${icon("chevronDown", 16)}</button>
    </span>`;
  return `
    <div class="pagehead">
      <div>
        <h1>안녕하세요, ${me.name} ${me.title}님!</h1>
        <div class="sub">오늘도 생산적인 하루 되세요.</div>
      </div>
      <div class="pagehead__right">${right}</div>
    </div>
    ${kpiCards()}
    ${directivesCard(state.divisionId)}
    <div class="grid-2">${todayMeetingsCard(state.divisionId)}${recentIssuesCard(state.divisionId)}</div>
    ${delayedTasksCard(state.divisionId)}
  `;
}

export function mount(view, { rerender }) {
  view.querySelectorAll("[data-dir]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-dir");
      if (confirmedDirectives.has(id)) confirmedDirectives.delete(id);
      else confirmedDirectives.add(id);
      rerender();
    });
  });
}
