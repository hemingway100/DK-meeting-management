import * as dashboard from "./dashboard.js";
import * as meetings from "./meetings.js";
import * as minutes from "./minutes.js";
import * as myMeetings from "./my-meetings.js";
import * as issues from "./issues.js";
import * as issueBoard from "./issue-board.js";
import * as issueReport from "./issue-report.js";
import * as tasks from "./tasks.js";
import * as kanban from "./kanban.js";
import * as myTasks from "./my-tasks.js";
import * as taskReport from "./task-report.js";
import * as org from "./org.js";
import * as employees from "./employees.js";
import * as reports from "./reports.js";
import * as notifications from "./notifications.js";
import * as settings from "./settings.js";
import { placeholder } from "../ui.js";

export const SCREENS = {
  dashboard,
  meetings,
  minutes,
  "my-meetings": myMeetings,
  issues,
  "issue-board": issueBoard,
  "issue-report": issueReport,
  tasks,
  kanban,
  "my-tasks": myTasks,
  "task-report": taskReport,
  org,
  employees,
  reports,
  notifications,
  settings,
  __notfound: { render: () => placeholder("페이지를 찾을 수 없습니다.") },
};
