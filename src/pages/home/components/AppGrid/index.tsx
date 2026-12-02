import type { ReactElement } from "react";
import styles from "./index.module.less";

export interface AppItem {
  name: string;
  desc: string;
  icon: IconName;
  common?: boolean;
}

type IconName =
  | "grid"
  | "alert"
  | "calendar"
  | "users"
  | "server"
  | "book"
  | "check"
  | "settings";

const ICONS: Record<IconName, ReactElement> = {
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
  )
};

const APPS: AppItem[] = [
  { name: "数据中心", desc: "业务数据汇总与报表分析", icon: "grid", common: true },
  { name: "告警中心", desc: "实时告警监控与处理", icon: "alert", common: true },
  { name: "值班管理", desc: "排班计划与值班记录", icon: "calendar", common: true },
  { name: "人员档案", desc: "组织架构与人员信息", icon: "users" },
  { name: "设备台账", desc: "设备资产登记与巡检", icon: "server" },
  { name: "知识库", desc: "制度文档与经验沉淀", icon: "book" },
  { name: "审批流转", desc: "申请审批与流程跟踪", icon: "check", common: true },
  { name: "系统设置", desc: "权限配置与参数管理", icon: "settings" },
  { name: "数据分析", desc: "多维度数据挖掘与趋势洞察", icon: "grid" },
  { name: "日志检索", desc: "全量日志聚合与关键字查询", icon: "book" },
  { name: "网络拓扑", desc: "链路状态与拓扑结构可视", icon: "server" },
  { name: "工单中心", desc: "事件工单创建与流转跟踪", icon: "check" },
  { name: "消息通知", desc: "多渠道告警通知与订阅", icon: "alert" },
  { name: "备份恢复", desc: "数据备份计划与恢复演练", icon: "server" },
  { name: "安全审计", desc: "操作行为审计与合规检查", icon: "settings" },
  { name: "流量监控", desc: "带宽占用与异常流量识别", icon: "grid" },
  { name: "资产管理", desc: "IT 资产全生命周期管理", icon: "book" },
  { name: "报表中心", desc: "周期报表生成与导出", icon: "check" },
  { name: "权限审计", desc: "账号权限分配与回收审查", icon: "users" },
  { name: "容量规划", desc: "资源水位预测与扩容建议", icon: "server" }
];

interface AppGridProps {
  onOpen: (app: AppItem) => void;
}

function AppGrid({ onOpen }: AppGridProps) {
  const commonApps = APPS.filter(app => app.common);
  return (
    <div className={styles.wrap}>
      <div className={styles.subLabel} style={{borderTop: 'none'}}>
        <span className={styles.subTitle}>常用应用</span>
        <span className={styles.subCode}>COMMON</span>
      </div>
      <div className={styles.commonGrid}>
        {commonApps.map(app => (
          <div
            key={app.name}
            className={styles.appEntry}
            onClick={() => onOpen(app)}
          >
            <span className={styles.appIndex}>
              {String(APPS.indexOf(app) + 1).padStart(2, "0")}
            </span>
            <div className={styles.appIcon}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {ICONS[app.icon]}
              </svg>
            </div>
            <div className={styles.appName}>{app.name}</div>
            <div className={styles.appDesc}>{app.desc}</div>
          </div>
        ))}
      </div>
      <div className={styles.subLabel}>
        <span className={styles.subTitle}>全部应用</span>
        <span className={styles.subCode}>ALL MODULES</span>
      </div>
      <div className={styles.appGrid}>
        {APPS.map((app, i) => (
          <div
            key={app.name}
            className={styles.appEntry}
            onClick={() => onOpen(app)}
          >
            <span className={styles.appIndex}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className={styles.appIcon}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {ICONS[app.icon]}
              </svg>
            </div>
            <div className={styles.appName}>{app.name}</div>
            <div className={styles.appDesc}>{app.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AppGrid

