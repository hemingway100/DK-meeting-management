import { pageHead, priorityTag, statusPill } from "../ui.js";
import { icon } from "../icons.js";
import {
  RECURRING, MEETING_DAYS, DIVISIONS, DIVISION_COLORS, ISSUES, TODAY,
  departmentsOf, currentUser, tasksOfIssue, addKeyIssue,
} from "../data.js";

const WD = ["일", "월", "화", "수", "목", "금", "토"];
const pad = (n) => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
const todayYM = { y: +TODAY.slice(0, 4), m: +TODAY.slice(5, 7) };

let ym = { ...todayYM };
let mode = "월간";

const isMeetingDay = (y, m, d) => MEETING_DAYS.includes(new Date(y, m - 1, d).getDay());
const meetMarker = (dIso) => `<div class="cal__meet" data-day="${dIso}">${icon("meeting", 13)} 주간회의</div>`;

function monthGrid() {
  const { y, m } = ym;
  const dim = new Date(y, m, 0).getDate();
  const prevDim = new Date(y, m - 1, 0).getDate();
  const startDow = new Date(y, m - 1, 1).getDay();
  const cells = [];
  for (let i = startDow; i > 0; i--) cells.push({ d: prevDim - i + 1, other: true });
  for (let d = 1; d <= dim; d++) cells.push({ d, other: false });
  let nextD = 1;
  while (cells.length < 42) cells.push({ d: nextD++, other: true });

  const dow = WD.map((w, i) => `<div class="cal__dow ${i === 0 ? "sun" : i === 6 ? "sat" : ""}">${w}</div>`).join("");
  const body = cells
    .map((c) => {
      const meet = !c.other && isMeetingDay(y, m, c.d);
      const dIso = iso(y, m, c.d);
      const isToday = !c.other && dIso === TODAY;
      const num = isToday ? `<span>${c.d}</span>` : c.d;
      return `<div class="cal__cell ${c.other ? "other" : ""} ${isToday ? "today" : ""} ${meet ? "meetday" : ""}" ${meet ? `data-day="${dIso}"` : ""}>
        <div class="cal__daynum">${num}</div>${meet ? meetMarker(dIso) : ""}
      </div>`;
    })
    .join("");
  return `<div class="cal__grid">${dow}${body}</div>`;
}

function weekStrip() {
  const base = new Date(TODAY + "T00:00:00");
  const sun = new Date(base);
  sun.setDate(base.getDate() - base.getDay());
  const cols = [...Array(7)]
    .map((_, i) => {
      const dt = new Date(sun);
      dt.setDate(sun.getDate() + i);
      const y = dt.getFullYear(), m = dt.getMonth() + 1, d = dt.getDate();
      const dIso = iso(y, m, d);
      const meet = isMeetingDay(y, m, d);
      return `<div class="cal__wcol">
        <div class="cal__whead ${i === 0 ? "sun" : ""}">${WD[i]} ${d}${dIso === TODAY ? ' <span class="dot" style="background:var(--blue-600)"></span>' : ""}</div>
        ${meet ? meetMarker(dIso) : '<div class="faint" style="font-size:11px;text-align:center;padding:8px 0">—</div>'}
      </div>`;
    })
    .join("");
  return `<div class="cal__week">${cols}</div>`;
}

function listView() {
  const { y, m } = ym;
  const dim = new Date(y, m, 0).getDate();
  const days = [];
  for (let d = 1; d <= dim; d++) if (isMeetingDay(y, m, d)) days.push(iso(y, m, d));
  if (!days.length) return `<div class="card"><div class="empty">회의가 없습니다.</div></div>`;
  const body = days
    .map(
      (dt) => `<div class="mrow" data-day="${dt}" style="cursor:pointer">
        <div class="mrow__time"><b>${dt.slice(5)}</b><span>${WD[new Date(dt + "T00:00:00").getDay()]}</span></div>
        <div class="mrow__body"><div class="mrow__title">전 본부 주간회의</div><div class="mrow__room">클릭하여 본부별 핵심 이슈 확인</div></div>
        ${icon("chevronRight", 16, "faint")}
      </div>`
    )
    .join("");
  return `<div class="card"><div class="card__body" style="padding-top:8px;padding-bottom:8px">${body}</div></div>`;
}

function calendarCard() {
  const seg = `<div class="seg">
    <button data-mode="월간" class="${mode === "월간" ? "on" : ""}">월간</button>
    <button data-mode="주간" class="${mode === "주간" ? "on" : ""}">주간</button>
    <button data-mode="목록" class="${mode === "목록" ? "on" : ""}">목록</button>
  </div>`;
  const inner = mode === "주간" ? weekStrip() : mode === "목록" ? listView() : monthGrid();
  return `<div class="cal">
    <div class="cal__toolbar">
      <button class="btn btn--sm" data-cal="today">오늘</button>
      <button class="cal__navbtn" data-cal="prev"><span style="display:inline-flex;transform:rotate(180deg)">${icon("chevronRight", 18)}</span></button>
      <button class="cal__navbtn" data-cal="next">${icon("chevronRight", 18)}</button>
      <span class="cal__title">${ym.y}년 ${ym.m}월</span>
      <span class="cal__sp"></span>
      ${seg}
    </div>
    ${mode === "목록" ? `<div style="padding:8px 12px">${inner}</div>` : inner}
  </div>`;
}

export function render() {
  const crumb = `<div class="muted" style="font-size:12.5px;margin-bottom:4px">회의관리 › 회의 일정</div>`;
  const right = `<span class="btn-group"><button class="btn btn--primary" data-open>${icon("plus", 16)} 회의 일정 등록</button><button class="btn btn--primary btn--split">${icon("chevronDown", 16)}</button></span>`;
  return (
    crumb +
    pageHead({ title: "회의 일정", sub: "매주 월·수·목·금 전 본부 주간회의 · 날짜를 클릭하면 본부별 핵심 이슈를 확인할 수 있습니다.", right }) +
    calendarCard()
  );
}

// ---------- 날짜 클릭 → 본부별 회의 핵심 이슈 모달 ----------
function openDayModal(dIso) {
  const wd = WD[new Date(dIso + "T00:00:00").getDay()];
  const sections = DIVISIONS.map((d) => {
    const tmpl = RECURRING.find((r) => r.divisionId === d.id);
    const issues = ISSUES.filter((i) => i.divisionId === d.id);
    const issHtml = issues.length
      ? issues
          .map(
            (i) => `<div class="irow">${priorityTag(i.priority)}<span class="irow__title">${i.title}</span><span class="irow__org">하위 업무 ${tasksOfIssue(i.id).length}</span>${statusPill(i.status)}</div>`
          )
          .join("")
      : `<div class="muted" style="padding:8px 0">기록된 핵심 이슈 없음</div>`;
    return `<div class="mtgsec">
      <div class="mtgsec__head">
        <span class="mtgsec__title"><span class="dot" style="background:${DIVISION_COLORS[d.id]}"></span>${d.name} 주간회의</span>
        <span class="muted" style="font-size:12.5px">${tmpl ? `${tmpl.start}~${tmpl.end} · ${tmpl.room}` : ""}</span>
      </div>
      ${issHtml}
    </div>`;
  }).join("");
  const wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.innerHTML = `<div class="modal">
    <div class="modal__head"><h3>${dIso} (${wd}) · 본부별 회의 핵심 이슈</h3><button class="delx" data-mclose>&times;</button></div>
    <div class="modal__body">${sections}</div>
    <div class="modal__foot"><button class="btn" data-mclose>닫기</button></div>
  </div>`;
  document.body.appendChild(wrap);
  wrap.addEventListener("click", (e) => { if (e.target === wrap || e.target.closest("[data-mclose]")) wrap.remove(); });
}

// ---------- 회의 일정 등록 (본부 선택 + 핵심 이슈 등록) ----------
function openCreateModal(rerender) {
  const divOpts = DIVISIONS.map((d) => `<option value="${d.id}" ${d.id === currentUser().divisionId ? "selected" : ""}>${d.name}</option>`).join("");
  const wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.innerHTML = `<div class="modal">
    <div class="modal__head"><h3>회의 일정 등록</h3><button class="delx" data-mclose>&times;</button></div>
    <div class="modal__body">
      <div class="formgrid">
        <div class="fld"><label>본부</label><select class="inp" id="cDiv">${divOpts}</select></div>
        <div class="fld"><label>회의 날짜</label><input class="inp" id="cDate" type="date" value="${TODAY}"></div>
      </div>
      <div class="sectlabel">핵심 이슈 <button class="linkbtn" data-add-issue>+ 핵심 이슈 추가</button></div>
      <div id="issueList"></div>
    </div>
    <div class="modal__foot"><button class="btn" data-mclose>취소</button><button class="btn btn--primary" data-msave>등록</button></div>
  </div>`;
  document.body.appendChild(wrap);
  const close = () => wrap.remove();
  const issueList = wrap.querySelector("#issueList");
  const divSel = wrap.querySelector("#cDiv");
  let n = 0;
  function addIssue() {
    n++;
    const deps = departmentsOf(divSel.value);
    const depOpts = `<option value="">직속</option>` + deps.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
    const b = document.createElement("div");
    b.className = "issblock";
    b.dataset.iss = "1";
    b.innerHTML = `<div class="issblock__head"><span>핵심 이슈 #${n}</span><button class="delx" data-del-iss>&times;</button></div>
      <div class="formgrid">
        <div class="fld full"><label>이슈 제목</label><input class="inp iss-title" placeholder="예: 해외 거래처 납기 지연"></div>
        <div class="fld"><label>우선순위</label><select class="inp iss-pri"><option>긴급</option><option>높음</option><option selected>보통</option><option>낮음</option></select></div>
        <div class="fld"><label>담당 부서</label><select class="inp iss-dep">${depOpts}</select></div>
      </div>`;
    issueList.appendChild(b);
  }
  addIssue();
  wrap.addEventListener("click", (e) => {
    if (e.target === wrap || e.target.closest("[data-mclose]")) return close();
    if (e.target.closest("[data-add-issue]")) return addIssue();
    const di = e.target.closest("[data-del-iss]");
    if (di) return di.closest(".issblock").remove();
    if (e.target.closest("[data-msave]")) return save();
  });
  function save() {
    const divisionId = divSel.value;
    const date = wrap.querySelector("#cDate").value || TODAY;
    const items = [...wrap.querySelectorAll("[data-iss]")]
      .map((b) => ({
        title: b.querySelector(".iss-title").value.trim(),
        priority: b.querySelector(".iss-pri").value,
        deptId: b.querySelector(".iss-dep").value || null,
      }))
      .filter((x) => x.title);
    if (!items.length) { alert("핵심 이슈를 1건 이상 입력하세요."); return; }
    items.forEach((it) => addKeyIssue({ divisionId, deptId: it.deptId, title: it.title, priority: it.priority, date }));
    close();
    rerender();
  }
}

export function mount(view, { rerender }) {
  view.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.getAttribute("data-mode"); rerender(); }));
  view.querySelectorAll("[data-cal]").forEach((b) =>
    b.addEventListener("click", () => {
      const a = b.getAttribute("data-cal");
      if (a === "today") ym = { ...todayYM };
      else if (a === "prev") ym = ym.m === 1 ? { y: ym.y - 1, m: 12 } : { y: ym.y, m: ym.m - 1 };
      else if (a === "next") ym = ym.m === 12 ? { y: ym.y + 1, m: 1 } : { y: ym.y, m: ym.m + 1 };
      rerender();
    })
  );
  view.querySelectorAll("[data-day]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); openDayModal(el.getAttribute("data-day")); }));
  view.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => openCreateModal(rerender)));
}
