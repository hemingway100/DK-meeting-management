import { pageHead } from "../ui.js";
import { currentUser, divisionName, deptName, DIVISIONS } from "../data.js";

export function render() {
  const me = currentUser();
  const row = (l, v) =>
    `<div style="display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--c-border-soft)"><span class="muted">${l}</span><span class="name">${v}</span></div>`;
  const toggle = (l, on) =>
    `<div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid var(--c-border-soft)"><span>${l}</span><span class="pill pill--${on ? "green" : "gray"}">${on ? "ON" : "OFF"}</span></div>`;

  const profile = `<div class="card" style="margin-bottom:16px"><div class="card__head"><h3>프로필</h3></div><div class="card__body" style="padding-top:2px">${row("이름", me.name)}${row("직급", me.title)}${row("본부", divisionName(me.divisionId))}${row("부서", me.deptId ? deptName(me.deptId) : "직속")}${row("이메일", me.email ?? "—")}</div></div>`;
  const noti = `<div class="card" style="margin-bottom:16px"><div class="card__head"><h3>알림 설정</h3></div><div class="card__body" style="padding-top:2px">${toggle("회의 리마인더", true)}${toggle("업무 마감 알림", true)}${toggle("신규 이슈 알림", false)}</div></div>`;
  const opts = DIVISIONS.map((d) => `<option>${d.name}</option>`).join("");
  const pref = `<div class="card"><div class="card__head"><h3>기본 본부 필터</h3></div><div class="card__body"><select class="sel"><option>전체 본부</option>${opts}</select></div></div>`;

  return pageHead({ title: "설정", sub: "환경 설정" }) + profile + noti + pref;
}
