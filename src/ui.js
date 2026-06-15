// Shared render helpers (return HTML strings).
import { icon } from "./icons.js";

const PILL = {
  신규: "indigo", 진행중: "green", 진행: "green", 검토중: "blue", 검토: "blue",
  해결: "green", 완료: "gray", 대기중: "gray", 대기: "gray", 보류: "amber", 예정: "blue",
};

export function statusPill(status) {
  const tone = PILL[status] ?? "gray";
  return `<span class="pill pill--${tone}">${status}</span>`;
}

export function priorityTag(priority) {
  return `<span class="pri pri-${priority}"><span class="pri__dot"></span>${priority}</span>`;
}

export function progressMini(pct) {
  return `<div class="mini"><div class="mini__track"><div class="mini__fill" style="width:${pct}%"></div></div><span class="mini__pct tnum">${pct}%</span></div>`;
}

export function card({ title, more, body, moreHref = "#" }) {
  const moreHtml = more ? `<a class="card__more" href="${moreHref}">${more} ${icon("chevronRight", 14)}</a>` : "";
  return `<div class="card"><div class="card__head"><h3>${title}</h3>${moreHtml}</div>${body}</div>`;
}

export function pageHead({ title, sub, right = "" }) {
  return `<div class="pagehead"><div><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ""}</div>${right ? `<div class="pagehead__right">${right}</div>` : ""}</div>`;
}

export function initials(name) {
  return name ? name.slice(0, 1) : "?";
}

export function placeholder(text) {
  return `<div class="card"><div class="placeholder">${icon("settings", 28)}<div style="margin-top:10px">${text}</div></div></div>`;
}
