// =========================================================
// HQ Workflow — app shell (sidebar + topbar) + hash router
// Vanilla ES module, no build step.
// =========================================================
import { icon } from "./icons.js";
import { DIVISIONS, currentUser, KPIS } from "./data.js";
import { SCREENS } from "./screens/index.js";

const NAV = [
  { type: "flat", route: "dashboard", label: "대시보드", icon: "dashboard" },
  {
    type: "group", id: "g-meeting", label: "회의관리", icon: "meeting",
    items: [
      { route: "meetings", label: "회의 일정" },
      { route: "minutes", label: "회의록" },
      { route: "my-meetings", label: "내 회의" },
    ],
  },
  {
    type: "group", id: "g-issue", label: "이슈관리", icon: "clock",
    items: [
      { route: "issues", label: "핵심 이슈" },
      { route: "issue-board", label: "이슈 보드" },
      { route: "issue-report", label: "이슈 리포트" },
    ],
  },
  {
    type: "group", id: "g-task", label: "업무관리", icon: "task",
    items: [
      { route: "tasks", label: "업무 목록" },
      { route: "kanban", label: "칸반 보드" },
      { route: "my-tasks", label: "내 업무" },
      { route: "task-report", label: "업무 리포트" },
    ],
  },
  {
    type: "group", id: "g-org", label: "조직관리", icon: "org",
    items: [
      { route: "org", label: "조직도" },
      { route: "employees", label: "직원 관리" },
    ],
  },
  { type: "flat", route: "reports", label: "보고서", icon: "report" },
  { type: "flat", route: "notifications", label: "알림", icon: "bell", badge: 12 },
  { type: "flat", route: "settings", label: "설정", icon: "settings" },
];

const state = {
  route: "dashboard",
  divisionId: null, // null = 전체 본부
  collapsed: new Set(),
};

const app = document.getElementById("app");

function routeFromHash() {
  const r = (location.hash || "#/dashboard").replace(/^#\//, "");
  return r || "dashboard";
}

// ---------------- Sidebar ----------------
function navHtml() {
  return NAV.map((n) => {
    if (n.type === "flat") {
      const active = state.route === n.route ? "active" : "";
      const badge = n.badge ? `<span class="nav__badge">${n.badge}</span>` : "";
      return `<a class="nav__flat ${active}" data-route="${n.route}" href="#/${n.route}">${icon(n.icon, 18)}<span>${n.label}</span>${badge}</a>`;
    }
    const collapsed = state.collapsed.has(n.id) ? "collapsed" : "";
    const items = n.items
      .map((it) => {
        const active = state.route === it.route ? "active" : "";
        return `<a class="nav__item ${active}" data-route="${it.route}" href="#/${it.route}">${it.label}</a>`;
      })
      .join("");
    return `<div class="nav__group ${collapsed}" data-group="${n.id}">
        <button class="nav__grouphead" data-toggle="${n.id}">${icon(n.icon, 18)}<span>${n.label}</span><span class="chev">${icon("chevronDown", 16)}</span></button>
        <div class="nav__sub">${items}</div>
      </div>`;
  }).join("");
}

function shellHtml() {
  const me = currentUser();
  const divOptions = `<option value="">전체 본부</option>` + DIVISIONS.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
  return `
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand__mark">${icon("task", 16)}</span>
        <span class="brand__name">HQ Workflow</span>
      </div>
      <nav class="nav" id="nav">${navHtml()}</nav>
    </aside>
    <div class="main">
      <header class="topbar">
        <button class="iconbtn" id="menuBtn">${icon("menu", 20)}</button>
        <label class="divfilter">
          <select id="divFilter" style="border:0;background:none;font:inherit;font-weight:600;color:inherit;outline:0;">${divOptions}</select>
        </label>
        <div class="topbar__spacer"></div>
        <button class="iconbtn bell" id="bellBtn">${icon("bell", 20)}<span class="bell__dot">12</span></button>
        <div class="user">
          <span class="avatar">${me.name.slice(0, 1)}</span>
          <span>
            <div class="user__name">${me.name} ${me.title}</div>
            <div class="user__sub">영업본부 / SCM</div>
          </span>
          ${icon("chevronDown", 16, "faint")}
        </div>
      </header>
      <main class="content"><div class="content__inner" id="view"></div></main>
    </div>
  </div>`;
}

// ---------------- Render ----------------
function ctx() {
  return { state, go, rerender: renderView, icon };
}

function renderView() {
  const view = document.getElementById("view");
  const screen = SCREENS[state.route] || SCREENS.__notfound;
  view.innerHTML = screen.render(ctx());
  if (screen.mount) screen.mount(view, ctx());
  // sync active nav
  document.querySelectorAll("#nav [data-route]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-route") === state.route);
  });
  document.querySelector(".content").scrollTop = 0;
}

function go(route) {
  location.hash = "#/" + route;
}

function mountShell() {
  app.innerHTML = shellHtml();

  // nav group collapse
  document.getElementById("nav").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle]");
    if (!btn) return;
    const id = btn.getAttribute("data-toggle");
    if (state.collapsed.has(id)) state.collapsed.delete(id);
    else state.collapsed.add(id);
    document.querySelector(`[data-group="${id}"]`)?.classList.toggle("collapsed");
  });

  // division filter
  document.getElementById("divFilter").addEventListener("change", (e) => {
    state.divisionId = e.target.value || null;
    renderView();
  });
}

window.addEventListener("hashchange", () => {
  state.route = routeFromHash();
  renderView();
});

state.route = routeFromHash();
mountShell();
renderView();
