import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import styles from "./index.module.less";

type AppIcon = "dashboard" | "alert" | "calendar" | "users" | "server" | "book" | "check" | "settings" | "chart" | "network" | "message" | "shield";

interface AppItem {
  name: string;
  description: string;
  category: string;
  icon: AppIcon;
  color: string;
  badge?: string;
}

const apps: AppItem[] = [
  { name: "数据总览", description: "业务指标与运行态势", category: "工作台", icon: "dashboard", color: "violet" },
  { name: "告警中心", description: "实时事件监控与处置", category: "运维管理", icon: "alert", color: "orange", badge: "8" },
  { name: "值班管理", description: "排班计划与交接记录", category: "协同办公", icon: "calendar", color: "blue" },
  { name: "人员档案", description: "组织架构与人员信息", category: "协同办公", icon: "users", color: "green" },
  { name: "设备台账", description: "资产登记、巡检与维护", category: "运维管理", icon: "server", color: "cyan" },
  { name: "知识中心", description: "制度文档与经验沉淀", category: "协同办公", icon: "book", color: "pink" },
  { name: "审批流程", description: "待办审批与流程跟踪", category: "协同办公", icon: "check", color: "green", badge: "3" },
  { name: "数据分析", description: "多维洞察与趋势分析", category: "数据服务", icon: "chart", color: "violet" },
  { name: "网络拓扑", description: "链路状态与拓扑可视", category: "运维管理", icon: "network", color: "blue" },
  { name: "消息通知", description: "订阅消息与通知设置", category: "协同办公", icon: "message", color: "orange" },
  { name: "安全审计", description: "操作行为与合规审查", category: "安全中心", icon: "shield", color: "cyan" },
  { name: "系统设置", description: "权限配置与参数管理", category: "系统管理", icon: "settings", color: "slate" }
];

const iconPaths: Record<AppIcon, ReactNode> = {
  dashboard: <><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="14" y="3" width="7" height="5" rx="2" /><rect x="14" y="11" width="7" height="10" rx="2" /><rect x="3" y="14" width="8" height="7" rx="2" /></>,
  alert: <><path d="m12 3 9 16H3L12 3Z" /><path d="M12 9v4m0 3h.01" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  server: <><rect x="3" y="3" width="18" height="8" rx="2" /><rect x="3" y="13" width="18" height="8" rx="2" /><path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6" /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
  check: <><path d="m5 12 4 4L19 6" /><circle cx="12" cy="12" r="9" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z" transform="translate(-1 -1)" /></>,
  chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /></>,
  network: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="m11 7-5 10m7-10 5 10M7 19h10" /></>,
  message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>
};

const categories = ["全部应用", "工作台", "协同办公", "运维管理", "数据服务", "安全中心", "系统管理"];

function HomeV2() {
  const [activeCategory, setActiveCategory] = useState("全部应用");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const filteredApps = useMemo(() => apps.filter(app =>
    (activeCategory === "全部应用" || app.category === activeCategory) &&
    `${app.name}${app.description}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [activeCategory, query]);

  const openApp = (name: string) => {
    setNotice(`${name} 已加入工作区`);
    window.setTimeout(() => setNotice(""), 2200);
  };

  return (
    <div className={styles.desktop}>
      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.pageTitle}><span className={styles.titleMark}>✦</span><strong>智能工作台</strong><span className={styles.titleDivider} /><span className={styles.titleSubtitle}>INTELLIGENT WORKSPACE</span></div>
          <div className={styles.topActions}><span className={styles.dateLabel}>周一 · 2025年 06月 16日</span><button className={styles.iconButton} aria-label="帮助" onClick={() => openApp("帮助中心")}>?</button><button className={styles.iconButton} aria-label="通知" onClick={() => openApp("通知中心")}><span className={styles.bell}>♧</span><i /></button><div className={styles.topAvatar}>林</div></div>
        </header>

        <div className={styles.content}>
          <section className={styles.stats} aria-label="运行概况">
            <div className={styles.statCard}><div className={`${styles.statIcon} ${styles.statPurple}`}>◈</div><div className={styles.statText}><span>今日处理事项</span><strong>28 <small>项</small></strong><em className={styles.trendUp}>↗ 12.8% <i>较昨日</i></em></div><div className={styles.sparkline}><svg viewBox="0 0 90 38" preserveAspectRatio="none"><path d="M2 32 C14 29 13 22 25 25 S39 31 48 19 S62 22 68 13 S79 16 88 4" /></svg></div></div>
            <div className={styles.statCard}><div className={`${styles.statIcon} ${styles.statOrange}`}>△</div><div className={styles.statText}><span>待处理告警</span><strong>08 <small>条</small></strong><em className={styles.trendDown}>↓ 3 条 <i>较昨日</i></em></div><div className={`${styles.sparkline} ${styles.sparkOrange}`}><svg viewBox="0 0 90 38" preserveAspectRatio="none"><path d="M2 8 C12 13 14 7 24 16 S37 10 46 20 S61 15 68 25 S79 20 88 33" /></svg></div></div>
            <div className={styles.statCard}><div className={`${styles.statIcon} ${styles.statGreen}`}>✓</div><div className={styles.statText}><span>系统运行状态</span><strong className={styles.healthy}>运行良好</strong><em><span className={styles.onlineDot} /> 所有服务正常</em></div><div className={styles.statusRing}><span>99.9<small>%</small></span></div></div>
          </section>

          <div className={styles.sectionHeading}><div><h2>应用中心</h2><p>访问你的常用工具与业务应用</p></div><button className={styles.manageButton} onClick={() => openApp("应用管理")}>管理应用 <span>↗</span></button></div>

          <section className={styles.appSection}>
            <div className={styles.appToolbar}><div className={styles.categories}>{categories.map(category => <button key={category} className={activeCategory === category ? styles.categoryActive : ""} onClick={() => setActiveCategory(category)}>{category}{category === "全部应用" && <span>12</span>}</button>)}</div><label className={styles.search}><span>⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索应用" /><kbd>⌘ K</kbd></label></div>
            <div className={styles.appGrid}>{filteredApps.length ? filteredApps.map((app, index) => (
              <button key={app.name} className={styles.appCard} onClick={() => openApp(app.name)}>
                <span className={`${styles.appIcon} ${styles[app.color]}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{iconPaths[app.icon]}</svg>{app.badge && <i>{app.badge}</i>}</span>
                <span className={styles.appInfo}><strong>{app.name}</strong><small>{app.description}</small></span><span className={styles.appArrow}>↗</span>
                <span className={styles.cardGlow} style={{ animationDelay: `${index * 0.1}s` }} />
              </button>
            )) : <div className={styles.emptyState}>没有找到匹配的应用，请尝试其他关键词。</div>}</div>
          </section>

          <footer className={styles.footer}><span><i /> 所有系统运行正常</span><span>NEBULA WORKSPACE <b>·</b> VERSION 2.6.1</span></footer>
        </div>
      </main>
      {notice && <div className={styles.toast}><span>✓</span>{notice}</div>}
    </div>
  );
}

export default HomeV2;