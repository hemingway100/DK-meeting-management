// =========================================================
// HQ Workflow — 회의·업무관리 시스템 · 목업 데이터 (DB 없음)
// 조직(본부▸부서▸직원) + 회의 ─ 핵심이슈 ─ 업무 태스크 연결 시나리오
// =========================================================

export const TODAY = "2026-06-16"; // (화)

// ---------- 조직: 본부 ----------
export const DIVISIONS = [
  { id: "d-plan", name: "기획조정실", short: "기조실" },
  { id: "d-sales", name: "영업본부", short: "영업" },
  { id: "d-prod", name: "생산본부", short: "생산" },
  { id: "d-support", name: "지원본부", short: "지원" },
];

// ---------- 조직: 부서 (기획조정실은 하위 부서 없음) ----------
export const DEPARTMENTS = [
  // 영업본부
  { id: "dep-dom", name: "산업영업(국내)", divisionId: "d-sales" },
  { id: "dep-mortar", name: "산업영업(국내 몰탈)", divisionId: "d-sales" },
  { id: "dep-nonmortar", name: "산업영업(국내 비몰탈)", divisionId: "d-sales" },
  { id: "dep-overseas", name: "산업영업(해외)", divisionId: "d-sales" },
  { id: "dep-foodpharma", name: "식의약영업팀", divisionId: "d-sales" },
  { id: "dep-scm", name: "SCM", divisionId: "d-sales" },
  // 생산본부
  { id: "dep-mdt", name: "MDT", divisionId: "d-prod" },
  { id: "dep-qaqc", name: "QA/QC", divisionId: "d-prod" },
  { id: "dep-prodops", name: "생산운영팀", divisionId: "d-prod" },
  // 지원본부
  { id: "dep-fa", name: "F&A", divisionId: "d-support" },
  { id: "dep-pc", name: "P&C", divisionId: "d-support" },
];

// ---------- 조직: 직원 ----------
export const EMPLOYEES = [
  { id: "u-kim", name: "김철수", title: "차장", divisionId: "d-sales", deptId: "dep-scm", email: "cs.kim@dkfine.com", isMe: true },
  { id: "u-park", name: "박영희", title: "과장", divisionId: "d-sales", deptId: "dep-scm" },
  { id: "u-lee", name: "이민수", title: "대리", divisionId: "d-prod", deptId: "dep-prodops" },
  { id: "u-choi", name: "최지연", title: "과장", divisionId: "d-support", deptId: "dep-fa" },
  { id: "u-jung", name: "정해성", title: "부장", divisionId: "d-sales", deptId: "dep-overseas" },
  { id: "u-han", name: "한지우", title: "대리", divisionId: "d-sales", deptId: "dep-dom" },
  { id: "u-seo", name: "서민재", title: "과장", divisionId: "d-prod", deptId: "dep-qaqc" },
  { id: "u-oh", name: "오세훈", title: "차장", divisionId: "d-prod", deptId: "dep-mdt" },
  { id: "u-yoon", name: "윤다은", title: "대리", divisionId: "d-support", deptId: "dep-pc" },
  { id: "u-kang", name: "강태웅", title: "실장", divisionId: "d-plan", deptId: null },
  { id: "u-moon", name: "문가영", title: "과장", divisionId: "d-plan", deptId: null },
  { id: "u-shin", name: "신동현", title: "대리", divisionId: "d-sales", deptId: "dep-mortar" },
  { id: "u-bae", name: "배수지", title: "사원", divisionId: "d-sales", deptId: "dep-foodpharma" },
];

export const CURRENT_USER_ID = "u-kim";

// ---------- 회의 (주간) ----------
// type: 정기 | 임시 · status: 예정 | 진행 | 완료
export const MEETINGS = [
  { id: "m-1", divisionId: "d-sales", title: "영업본부 주간회의", type: "정기", date: "2026-06-16", start: "09:00", end: "10:00", room: "대회의실 A", status: "예정", attendees: ["u-kim", "u-jung", "u-han", "u-park", "u-shin"] },
  { id: "m-2", divisionId: "d-plan", title: "기획조정실 주간회의", type: "정기", date: "2026-06-16", start: "11:00", end: "12:00", room: "화상회의실", status: "예정", attendees: ["u-kang", "u-moon"] },
  { id: "m-3", divisionId: "d-prod", title: "생산본부 주간회의", type: "정기", date: "2026-06-16", start: "14:00", end: "15:00", room: "대회의실 B", status: "예정", attendees: ["u-oh", "u-seo", "u-lee"] },
  { id: "m-4", divisionId: "d-support", title: "지원본부 주간회의", type: "정기", date: "2026-06-15", start: "10:00", end: "11:00", room: "소회의실 1", status: "완료", attendees: ["u-choi", "u-yoon"] },
  { id: "m-5", divisionId: "d-sales", title: "해외영업 긴급 점검", type: "임시", date: "2026-06-15", start: "16:00", end: "16:40", room: "화상회의실", status: "완료", attendees: ["u-jung", "u-kim"] },
  { id: "m-6", divisionId: "d-prod", title: "QA 불량 대책 회의", type: "임시", date: "2026-06-17", start: "10:00", end: "11:00", room: "대회의실 B", status: "예정", attendees: ["u-seo", "u-oh"] },
  { id: "m-7", divisionId: "d-sales", title: "SCM 재고 점검", type: "정기", date: "2026-06-18", start: "09:30", end: "10:00", room: "소회의실 2", status: "예정", attendees: ["u-kim", "u-park"] },
  { id: "m-8", divisionId: "d-support", title: "재무 마감 리뷰", type: "정기", date: "2026-06-19", start: "14:00", end: "15:00", room: "소회의실 1", status: "예정", attendees: ["u-choi"] },
  { id: "m-9", divisionId: "d-plan", title: "월간 전략 점검", type: "정기", date: "2026-06-19", start: "16:00", end: "17:00", room: "대회의실 A", status: "예정", attendees: ["u-kang", "u-moon", "u-jung"] },
];

// 정기 회의 (주간 반복) — 캘린더 표시용 · weekday 0=일..6=토
export const RECURRING = [
  { divisionId: "d-sales", weekday: 1, start: "09:00", end: "10:00", room: "대회의실 A", title: "영업본부 주간회의" },
  { divisionId: "d-prod", weekday: 3, start: "10:00", end: "11:00", room: "대회의실 B", title: "생산본부 주간회의" },
  { divisionId: "d-plan", weekday: 4, start: "11:00", end: "12:00", room: "화상회의실", title: "기획조정실 주간회의" },
  { divisionId: "d-support", weekday: 5, start: "14:00", end: "15:00", room: "대회의실 C", title: "지원본부 주간회의" },
];
export const DIVISION_COLORS = { "d-plan": "#7c3aed", "d-sales": "#2563eb", "d-prod": "#16a34a", "d-support": "#f97316" };
// 매주 회의가 열리는 요일 (월·수·목·금) — 이 날은 전 본부가 각각 회의를 진행
export const MEETING_DAYS = [1, 3, 4, 5];

// 헤드라인 KPI(디자인 수치와 일치)
export const KPIS = {
  activeTasks: { value: 127, deltaText: "지난주 대비 ↑ 8%" },
  delayedTasks: { value: 9, deltaText: "지난주 대비 ↓ 2건" },
  keyIssues: { value: 23, deltaText: "지난주 대비 ↑ 5건" },
  weekMeetings: { value: 16, deltaText: "이번주 남은 회의 6건" },
};

// 본부별 업무 진행률(디자인 수치와 일치)
export const DIVISION_PROGRESS = [
  { divisionId: "d-sales", pct: 87 },
  { divisionId: "d-prod", pct: 73 },
  { divisionId: "d-support", pct: 91 },
  { divisionId: "d-plan", pct: 95 },
];

// ---------- 대표 지시사항 ----------
// target: divisionId | null(전사) · priority: 높음 | 보통 | 낮음
export const DIRECTIVES = [
  { id: "dir-1", title: "해외 거래처 납기 지연 대응 방안 보고", from: "대표이사", date: "2026-06-15", due: "2026-06-18", target: "d-sales", priority: "높음" },
  { id: "dir-2", title: "QA 불량률 2% 이하 개선계획 수립", from: "대표이사", date: "2026-06-15", due: "2026-06-20", target: "d-prod", priority: "높음" },
  { id: "dir-3", title: "하반기 신제품 단가 경쟁력 재검토", from: "대표이사", date: "2026-06-14", due: "2026-06-24", target: "d-sales", priority: "보통" },
  { id: "dir-4", title: "ERP 2차 오픈 일정 확정 및 보고", from: "대표이사", date: "2026-06-13", due: "2026-06-19", target: "d-support", priority: "보통" },
  { id: "dir-5", title: "전사 안전재고 정책 수립", from: "대표이사", date: "2026-06-12", due: "2026-06-26", target: null, priority: "낮음" },
];

// ---------- 핵심이슈 ----------
// priority: 긴급 | 높음 | 보통 | 낮음 · status: 신규 | 진행중 | 검토중 | 해결 | 보류
export const ISSUES = [
  { id: "i-1", title: "해외 거래처 납기 지연", priority: "긴급", status: "진행중", divisionId: "d-sales", deptId: "dep-scm", meetingId: "m-5", reporterId: "u-jung", createdDate: "2026-06-15", detail: "주요 해외 거래처 2곳의 납기가 2주 이상 지연. 생산 일정 및 선적 재조정 필요." },
  { id: "i-2", title: "QA 불량률 증가", priority: "높음", status: "검토중", divisionId: "d-prod", deptId: "dep-qaqc", meetingId: "m-4", reporterId: "u-seo", createdDate: "2026-06-15", detail: "최근 3주 HPMC 라인 불량률 1.2%→2.7% 상승. 원인 분석 진행 중." },
  { id: "i-3", title: "SCM 재고 부족", priority: "보통", status: "진행중", divisionId: "d-sales", deptId: "dep-scm", meetingId: "m-5", reporterId: "u-kim", createdDate: "2026-06-14", detail: "핵심 원자재 안전재고 미달. 발주 리드타임 고려한 선제 발주 필요." },
  { id: "i-4", title: "신규 ERP 구축 일정 조정", priority: "낮음", status: "신규", divisionId: "d-support", deptId: "dep-fa", meetingId: "m-4", reporterId: "u-choi", createdDate: "2026-06-13", detail: "ERP 2차 오픈 일정과 결산 일정 충돌. 마일스톤 재조정 검토." },
  { id: "i-5", title: "몰탈 신제품 단가 경쟁력 저하", priority: "높음", status: "진행중", divisionId: "d-sales", deptId: "dep-mortar", meetingId: "m-1", reporterId: "u-shin", createdDate: "2026-06-12", detail: "경쟁사 대비 단가 8% 높음. 원가 절감 또는 볼륨 티어 견적 검토." },
  { id: "i-6", title: "생산 라인 가동률 개선", priority: "보통", status: "진행중", divisionId: "d-prod", deptId: "dep-prodops", meetingId: "m-3", reporterId: "u-lee", createdDate: "2026-06-11", detail: "2라인 가동률 78%. 병목 공정 식별 및 개선안 필요." },
  { id: "i-7", title: "식의약 인증 갱신 지연", priority: "높음", status: "보류", divisionId: "d-sales", deptId: "dep-foodpharma", meetingId: "m-1", reporterId: "u-bae", createdDate: "2026-06-10", detail: "식의약 인증 서류 보완 요청. 제출 일정 지연으로 신규 수주 영향." },
  { id: "i-8", title: "인사평가 시스템 개선", priority: "낮음", status: "신규", divisionId: "d-support", deptId: "dep-pc", meetingId: "m-4", reporterId: "u-yoon", createdDate: "2026-06-10", detail: "평가 항목 현행화 및 평가자 교육 필요." },
  { id: "i-9", title: "MDT 신규 배합 검증", priority: "보통", status: "검토중", divisionId: "d-prod", deptId: "dep-mdt", meetingId: "m-3", reporterId: "u-oh", createdDate: "2026-06-09", detail: "타일본드 신규 배합의 보수성·작업성 검증 진행." },
  { id: "i-10", title: "국내 비몰탈 신규 채널 발굴", priority: "보통", status: "진행중", divisionId: "d-sales", deptId: "dep-nonmortar", meetingId: "m-1", reporterId: "u-han", createdDate: "2026-06-08", detail: "페인트·세제 분야 신규 채널 3곳 접촉." },
];

// ---------- 업무 태스크 ----------
// status: 대기중 | 진행중 | 검토중 | 완료 | 보류 · priority: 높음 | 보통 | 낮음
export const TASKS = [
  // 김철수(내 업무)
  { id: "t-1", title: "발주서 작성 및 발송", issueId: "i-3", assigneeId: "u-kim", due: "2026-06-18", priority: "높음", status: "진행중", progress: 60 },
  { id: "t-2", title: "안전재고 기준 재산정", issueId: "i-3", assigneeId: "u-kim", due: "2026-06-22", priority: "보통", status: "진행중", progress: 35 },
  { id: "t-3", title: "납기 지연 거래처 협의 정리", issueId: "i-1", assigneeId: "u-kim", due: "2026-06-19", priority: "높음", status: "진행중", progress: 50 },
  { id: "t-4", title: "주간 영업 실적 취합", issueId: "i-5", assigneeId: "u-kim", due: "2026-06-17", priority: "보통", status: "진행중", progress: 80 },
  { id: "t-5", title: "선적 일정 재조정안", issueId: "i-1", assigneeId: "u-kim", due: "2026-06-23", priority: "높음", status: "진행중", progress: 20 },
  { id: "t-6", title: "재고 리포트 초안 검토", issueId: "i-3", assigneeId: "u-kim", due: "2026-06-16", priority: "보통", status: "검토중", progress: 90 },
  { id: "t-7", title: "볼륨 티어 견적안 검토", issueId: "i-5", assigneeId: "u-kim", due: "2026-06-20", priority: "보통", status: "검토중", progress: 75 },
  { id: "t-8", title: "차주 회의 안건 정리", issueId: "i-3", assigneeId: "u-kim", due: "2026-06-21", priority: "낮음", status: "대기중", progress: 0 },

  // 지연(마감 초과) 업무 — 대시보드 '지연 업무'
  { id: "t-9", title: "해외거래처 발주서 확인", issueId: "i-1", assigneeId: "u-park", due: "2026-06-10", priority: "높음", status: "진행중", progress: 40 },
  { id: "t-10", title: "생산 라인 개선안 검토", issueId: "i-6", assigneeId: "u-lee", due: "2026-06-12", priority: "높음", status: "진행중", progress: 55 },
  { id: "t-11", title: "월간 재무 보고서 작성", issueId: "i-4", assigneeId: "u-choi", due: "2026-06-13", priority: "보통", status: "진행중", progress: 30 },

  // 타 담당자
  { id: "t-12", title: "불량 원인 8D 분석", issueId: "i-2", assigneeId: "u-seo", due: "2026-06-20", priority: "높음", status: "진행중", progress: 45 },
  { id: "t-13", title: "라인 점검 체크리스트 작성", issueId: "i-2", assigneeId: "u-seo", due: "2026-06-24", priority: "보통", status: "대기중", progress: 0 },
  { id: "t-14", title: "신규 배합 시험 성적서 정리", issueId: "i-9", assigneeId: "u-oh", due: "2026-06-25", priority: "보통", status: "진행중", progress: 25 },
  { id: "t-15", title: "ERP 마일스톤 재조정 회의록", issueId: "i-4", assigneeId: "u-choi", due: "2026-06-26", priority: "낮음", status: "대기중", progress: 0 },
  { id: "t-16", title: "신규 채널 미팅 일정 조율", issueId: "i-10", assigneeId: "u-han", due: "2026-06-19", priority: "보통", status: "진행중", progress: 60 },
  { id: "t-17", title: "식의약 인증 보완 서류 준비", issueId: "i-7", assigneeId: "u-bae", due: "2026-06-27", priority: "높음", status: "보류", progress: 10 },
  { id: "t-18", title: "원가 절감 시뮬레이션", issueId: "i-5", assigneeId: "u-shin", due: "2026-06-23", priority: "보통", status: "진행중", progress: 50 },
  { id: "t-19", title: "인사평가 항목 초안", issueId: "i-8", assigneeId: "u-yoon", due: "2026-06-30", priority: "낮음", status: "대기중", progress: 0 },
  { id: "t-20", title: "가동률 데이터 수집", issueId: "i-6", assigneeId: "u-lee", due: "2026-06-18", priority: "보통", status: "검토중", progress: 85 },
  // 완료 샘플(김철수 완료 12건 중 일부)
  { id: "t-21", title: "전월 발주 마감 정리", issueId: "i-3", assigneeId: "u-kim", due: "2026-06-05", priority: "보통", status: "완료", progress: 100 },
  { id: "t-22", title: "거래처 컨택 리스트 갱신", issueId: "i-1", assigneeId: "u-kim", due: "2026-06-06", priority: "낮음", status: "완료", progress: 100 },
];

// 김철수 완료 업무 보강 (대시보드 '완료 12'와 일치)
[
  "5월 수출 실적 마감", "거래처 여신 점검", "샘플 발송 내역 정리", "월초 재고 실사",
  "운송사 단가 재협상", "수입 통관 서류 검토", "거래처 클레임 회신", "주간 KPI 보고",
  "신규 코드 등록 요청", "분기 매출 예측 갱신",
].forEach((title, i) => {
  TASKS.push({ id: `t-c${i + 1}`, title, issueId: "i-3", assigneeId: "u-kim", due: `2026-06-0${(i % 9) + 1}`, priority: "보통", status: "완료", progress: 100 });
});

// =========================================================
// 조회 헬퍼
// =========================================================
const empById = new Map(EMPLOYEES.map((e) => [e.id, e]));
const divById = new Map(DIVISIONS.map((d) => [d.id, d]));
const depById = new Map(DEPARTMENTS.map((d) => [d.id, d]));
const issueById = new Map(ISSUES.map((i) => [i.id, i]));
const meetingById = new Map(MEETINGS.map((m) => [m.id, m]));

export const employee = (id) => empById.get(id);
export const division = (id) => divById.get(id);
export const department = (id) => depById.get(id);
export const issue = (id) => issueById.get(id);
export const meeting = (id) => meetingById.get(id);
export const currentUser = () => empById.get(CURRENT_USER_ID);

// 회의 등록 시 핵심 이슈를 추가 — 이슈관리/회의 모달과 연동
let _iseq = 500;
export function addKeyIssue({ divisionId, deptId, title, priority, date }) {
  const m = MEETINGS.find((mm) => mm.divisionId === divisionId);
  const id = `i-n${++_iseq}`;
  ISSUES.push({ id, title, priority: priority || "보통", status: "신규", divisionId, deptId: deptId || null, meetingId: m ? m.id : null, reporterId: CURRENT_USER_ID, createdDate: date || TODAY, detail: "" });
  return id;
}

export const divisionName = (id) => division(id)?.name ?? "—";
export const deptName = (id) => (id ? department(id)?.name ?? "—" : "직속");

/** "본부 / 부서" 경로 문자열 */
export function orgPath(divisionId, deptId) {
  const d = divisionName(divisionId);
  return deptId ? `${d} / ${deptName(deptId)}` : d;
}

/** "이민수 대리 (생산운영팀)" 형태 */
export function employeeLabel(id) {
  const e = employee(id);
  if (!e) return "—";
  const where = e.deptId ? deptName(e.deptId) : divisionName(e.divisionId);
  return `${e.name} ${e.title} (${where})`;
}

export function departmentsOf(divisionId) {
  return DEPARTMENTS.filter((d) => d.divisionId === divisionId);
}
export function employeesOf(divisionId) {
  return EMPLOYEES.filter((e) => e.divisionId === divisionId);
}
export function tasksOfIssue(issueId) {
  return TASKS.filter((t) => t.issueId === issueId);
}
export function tasksOf(assigneeId) {
  return TASKS.filter((t) => t.assigneeId === assigneeId);
}
export function issuesOfMeeting(meetingId) {
  return ISSUES.filter((i) => i.meetingId === meetingId);
}

/** 본부 필터 적용 (null=전체) */
export function filterByDivision(rows, divisionId, key = "divisionId") {
  if (!divisionId) return rows;
  return rows.filter((r) => r[key] === divisionId);
}

export const isOverdue = (task) => task.status !== "완료" && task.due < TODAY;
export const dPlus = (due) => {
  const a = new Date(due + "T00:00:00");
  const b = new Date(TODAY + "T00:00:00");
  return Math.round((b - a) / 86400000);
};

export function meetingsOn(date) {
  return MEETINGS.filter((m) => m.date === date).sort((a, b) => a.start.localeCompare(b.start));
}

/** 대표 지시사항 — 본부 필터(전사 지시는 항상 포함) */
export function directivesForDivision(divisionId) {
  if (!divisionId) return DIRECTIVES;
  return DIRECTIVES.filter((d) => d.target === divisionId || d.target === null);
}
export const directiveTarget = (d) => (d.target ? divisionName(d.target) : "전사");
