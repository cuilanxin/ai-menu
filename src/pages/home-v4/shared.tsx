import type { ReactNode } from "react";
import type { AppIconName, AppMeta, ThemeItem } from "./types";

export const WIN_MIN_W = 380;
export const WIN_MIN_H = 240;


export const baseApps: AppMeta[] = [
  { name: "审批流转", desc: "申请审批与流程跟踪", icon: "check" },
  {
    name: "发起研判",
    desc: "发起研判任务与线索核查",
    icon: "search",
    isResearch: true,
    defaultSize: { w: 660, h: 640 }
  },
  { name: "AI 助手", desc: "智能问答与指令调度", icon: "chat", isAI: true },
  {
    name: "应用商店",
    desc: "下载与管理桌面应用",
    icon: "store",
    isCore: true,
    isStore: true
  }
];

export const storeApps: AppMeta[] = [
  { name: "智慧警务", desc: "警务数据汇聚与实战应用", icon: "shield" },
  { name: "数侦指挥台", desc: "数字化侦查指挥调度", icon: "monitor" },
  { name: "中心简介", desc: "中心职能介绍与风采展示", icon: "book" },
  { name: "数据展示中心", desc: "业务数据可视化展示", icon: "grid" },
  { name: "侦查研判中心", desc: "案件线索碰撞与深度研判", icon: "search" },
  { name: "综合业务中心", desc: "跨警种业务协同办理", icon: "users" },
  { name: "基础管控平台", desc: "基础要素采集与管控", icon: "settings" },
  { name: "智慧侦查助手", desc: "侦查辅助工具与线索管理", icon: "clipboard" },
  { name: "AI 智能笔录", desc: "智能笔录生成与规范校验", icon: "chat" },
  { name: "数侦工作流", desc: "侦查流程编排与任务流转", icon: "workflow" },
  { name: "运维配置中心", desc: "平台运维与参数配置", icon: "server" },
  { name: "系统工具", desc: "常用系统工具合集", icon: "tool" },
  { name: "系统监控", desc: "平台运行状态监控告警", icon: "activity" },
  { name: "系统管理", desc: "用户角色与数据字典管理", icon: "database" }
];

export const allApps: AppMeta[] = [...baseApps, ...storeApps];

export const statsMap: Record<string, [string, string][]> = {
  "审批流转": [["待我审批", "06"], ["进行中", "14"], ["本周完结", "52"]],
  "发起研判": [["今日任务", "05"], ["进行中", "03"], ["本周完结", "12"]],
  "AI 助手": [["今日对话", "34"], ["指令执行", "18"], ["满意度", "96%"]],
  "应用商店": [["可装应用", "18"], ["需申请", "02"], ["本月下载", "28"]],
  "智慧警务": [["接入警种", "08"], ["数据汇聚", "12万"], ["实战应用", "96%"]],
  "数侦指挥台": [["在侦案件", "18"], ["指挥调度", "42"], ["在线时长", "99%"]],
  "中心简介": [["职能部门", "07"], ["风采展示", "24"], ["访问量", "3.6k"]],
  "数据展示中心": [["展示大屏", "06"], ["图表类型", "18"], ["数据源", "12"]],
  "侦查研判中心": [["研判任务", "15"], ["线索碰撞", "208"], ["成案率", "23%"]],
  "综合业务中心": [["业务事项", "86"], ["协同部门", "09"], ["办结率", "94%"]],
  "基础管控平台": [["管控要素", "16"], ["采集入库", "5.2万"], ["准确率", "97%"]],
  "智慧侦查助手": [["辅助工具", "12"], ["今日调用", "67"], ["覆盖率", "82%"]],
  "AI 智能笔录": [["今日笔录", "09"], ["规范校验", "100%"], ["平均时长", "-35%"]],
  "数侦工作流": [["流程模板", "14"], ["进行中", "21"], ["本月完结", "136"]],
  "运维配置中心": [["服务节点", "09"], ["配置项", "186"], ["可用性", "99.9%"]],
  "系统工具": [["工具数量", "18"], ["常用工具", "08"], ["今日使用", "54"]],
  "系统监控": [["监控指标", "86"], ["告警条数", "03"], ["健康度", "98%"]],
  "系统管理": [["用户数", "128"], ["角色数", "06"], ["数据字典", "74"]]
};

export const themes: ThemeItem[] = [
  { key: "", name: "琥珀金", color: "#ffb350", rgb: "255, 179, 80" },
  { key: "violet", name: "暗紫罗兰", color: "#8b7cf8", rgb: "139, 124, 248" },
  { key: "blue", name: "暗蓝电光", color: "#4d8bff", rgb: "77, 139, 255" },
  { key: "emerald", name: "暗青翡翠", color: "#34d399", rgb: "52, 211, 153" },
  { key: "crimson", name: "暗红绯色", color: "#f43f5e", rgb: "244, 63, 94" },
  { key: "bright-cyan", name: "亮青蓝", color: "#38bdf8", rgb: "56, 189, 248" },
  { key: "bright-violet", name: "亮紫罗兰", color: "#a78bfa", rgb: "167, 139, 250" },
  { key: "bright-emerald", name: "亮翡翠", color: "#4ade80", rgb: "74, 222, 128" },
  { key: "bright-silver", name: "银白", color: "#cbd5e1", rgb: "203, 213, 225" }
];

export function brighten(rgb: string): string {
  return rgb
    .split(",")
    .map(part => {
      const c = parseInt(part.trim(), 10);
      return Math.round(c + (255 - c) * 0.35);
    })
    .join(", ");
}

const iconPaths: Record<AppIconName, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
  alert: (
    <>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </>
  ),
  users: (
    <>
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </>
  ),
  server: (
    <>
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </>
  ),
  check: (
    <>
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
    </>
  ),
  chat: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />,
  store: (
    <>
      <path d="M6 2l-3 5v13a2 2 0 002 2h14a2 2 0 002-2V7l-3-5z" />
      <line x1="3" y1="7" x2="21" y2="7" />
      <path d="M16 12a4 4 0 01-8 0" />
    </>
  ),
  clipboard: (
    <>
      <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </>
  ),
  monitor: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </>
  ),
  video: (
    <>
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" />
    </>
  ),
  mail: (
    <>
      <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
      <polyline points="22,6 12,13 2,6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </>
  ),
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  workflow: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <path d="M7 11v4a2 2 0 002 2h4" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </>
  ),
  tool: (
    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
  ),
  activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </>
  )
};

export function Icon({ name }: { name: AppIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}