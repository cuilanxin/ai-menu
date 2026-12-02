import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/types";
import ChatBody from "./components/ChatBody";
import ExpiredBody from "./components/ExpiredBody";
import ModuleBody from "./components/ModuleBody";
import ParticlesCanvas from "./components/ParticlesCanvas";
import ResearchForm from "./components/ResearchForm";
import Desktop from "./components/Desktop";
import StoreBody from "./components/StoreBody";
import Win from "./components/Win";
import { Icon, allApps, baseApps, brighten, themes } from "./shared";
import type { AppMeta, InstalledInfo, WinState } from "./types";
import styles from "./index.module.less";

let nextId = 1;

interface NoticeItem {
  id: number;
  title: string;
  body: string;
  time: string;
}

const initialNotices: NoticeItem[] = [
  { id: 101, title: "告警中心", body: "3 号服务器 CPU 使用率超过 85%，请及时处理。", time: "10:24" },
  { id: 102, title: "审批流转", body: "「设备维修申请」已提交，等待你的审批。", time: "09:56" },
  { id: 103, title: "值班管理", body: "明日 08:00 值班交接，请提前确认排班。", time: "昨天" },
  { id: 104, title: "系统消息", body: "桌面控制台已更新至最新版本。", time: "昨天" }
];

const dutyRoster: { name: string; phone: string }[][] = [
  [{ name: "张伟", phone: "13800002048" }, { name: "李娜", phone: "13900006135" }],
  [{ name: "王强", phone: "13700009021" }, { name: "赵敏", phone: "13600007789" }],
  [
    { name: "陈晨", phone: "13500003366" },
    { name: "刘洋", phone: "18800005412" },
    { name: "宋佳", phone: "13300008852" },
    { name: "韩磊", phone: "18900007104" }
  ],
  [{ name: "孙浩", phone: "15000008874" }, { name: "周颖", phone: "18600002290" }],
  [{ name: "吴斌", phone: "13900006053" }, { name: "郑爽", phone: "13700004108" }],
  [
    { name: "郑凯", phone: "15800009327" },
    { name: "冯雪", phone: "13500006641" },
    { name: "高峰", phone: "13600009918" }
  ],
  [{ name: "许磊", phone: "18600007519" }, { name: "何静", phone: "13900003086" }]
];

function formatPhone(phone: string): string {
  return phone.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1 $2 $3");
}

interface IconPos {
  x: number;
  y: number;
}

interface WinSize {
  w: number;
  h: number;
}

const ICON_POS_KEY = "v3-icon-positions";
const WIN_SIZE_KEY = "v3-win-sizes";

function loadMap<T>(key: string): Record<string, T> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, T>) : {};
  } catch {
    return {};
  }
}

const INSTALLED_KEY = "v3-installed";

function loadInstalled(): Record<string, InstalledInfo> {
  try {
    const raw = localStorage.getItem(INSTALLED_KEY);
    if (raw) return JSON.parse(raw) as Record<string, InstalledInfo>;
  } catch {
    /* ignore */
  }
  const init: Record<string, InstalledInfo> = {};
  baseApps.forEach(a => {
    init[a.name] = {};
  });
  return init;
}

function HomeV3() {
  const [wins, setWins] = useState<Record<string, WinState>>({});
  const [activeWin, setActiveWin] = useState<string | null>(null);
  const zTopRef = useRef(100);
  const cascadeRef = useRef(0);

  const [theme, setTheme] = useState<string>(() => {
    try {
      return localStorage.getItem("v3-theme") || "";
    } catch {
      return "";
    }
  });
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [themePopOpen, setThemePopOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const [userPopOpen, setUserPopOpen] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);
  const [msgLoading, setMsgLoading] = useState(false);
  const [calMonth, setCalMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );
  const [ctx, setCtx] = useState<{ open: boolean; x: number; y: number }>({
    open: false,
    x: 0,
    y: 0
  });
  const [now, setNow] = useState(() => new Date());

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "ai",
      text: "指挥系统已就绪。我是 AI 助手，可为你查询数据、处理告警、调度模块。请下达指令。",
      typing: false,
      cursor: true
    }
  ]);
  const [locked, setLocked] = useState(false);
  const lockRef = useRef(false);

  const addMsg = useCallback((role: ChatMessage["role"], text: string) => {
    setMessages(prev => [
      ...prev,
      { id: nextId++, role, text, typing: false, cursor: false }
    ]);
  }, []);

  const mockReply = useCallback((text: string) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setLocked(true);
    const id = nextId++;
    setMessages(prev => [
      ...prev,
      { id, role: "ai", text: "", typing: true, cursor: false }
    ]);
    setTimeout(() => {
      let i = 0;
      const timer = setInterval(() => {
        i++;
        const done = i >= text.length;
        setMessages(prev =>
          prev.map(m =>
            m.id === id
              ? { ...m, text: text.slice(0, i), typing: false, cursor: !done }
              : m
          )
        );
        if (done) {
          clearInterval(timer);
          setTimeout(() => {
            setMessages(prev =>
              prev.map(m => (m.id === id ? { ...m, cursor: false } : m))
            );
            lockRef.current = false;
            setLocked(false);
          }, 600);
        }
      }, 24);
    }, 800);
  }, []);

  const handleSend = useCallback(
    (text: string) => {
      addMsg("user", text);
      mockReply("指令已接收，正在解析。当前为演示环境，接入后端后我将基于业务数据为你提供分析结果。");
    },
    [addMsg, mockReply]
  );

  const addNotice = useCallback((title: string, body: string) => {
    setNotices(prev => [{ id: nextId++, title, body, time: "刚刚" }, ...prev]);
  }, []);

  function refreshMessages() {
    if (msgLoading) return;
    setMsgLoading(true);
    setTimeout(() => {
      setNotices(initialNotices);
      setMsgLoading(false);
    }, 600);
  }

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("v3-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {

    const close = () => {
      setMenuOpen(false);
      setThemePopOpen(false);
      setCalendarOpen(false);

      setUserPopOpen(false);
      setLogoutConfirm(false);

      setIconCtx(c => ({ ...c, open: false }));
      setCtx(c => (c.open ? { ...c, open: false } : c));
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const themeItem = themes.find(t => t.key === theme) ?? themes[0];


  const [notices, setNotices] = useState<NoticeItem[]>(initialNotices);
  const [iconPositions, setIconPositions] = useState<Record<string, IconPos>>(() =>
    loadMap<IconPos>(ICON_POS_KEY)
  );
  const [winSizes, setWinSizes] = useState<Record<string, WinSize>>(() =>
    loadMap<WinSize>(WIN_SIZE_KEY)
  );
  const [installed, setInstalled] = useState<Record<string, InstalledInfo>>(loadInstalled);
  const [applyTarget, setApplyTarget] = useState<AppMeta | null>(null);
  const [applyMode, setApplyMode] = useState<"install" | "renew">("install");
  const [applyName, setApplyName] = useState("");
  const [applyPhone, setApplyPhone] = useState("");
  const [applyReason, setApplyReason] = useState("");
  const [applyDays, setApplyDays] = useState(30);
  const [iconCtx, setIconCtx] = useState<{
    open: boolean;
    x: number;
    y: number;
    name: string;
  }>({ open: false, x: 0, y: 0, name: "" });

  const desktopApps = allApps.filter(a => installed[a.name]);

  const [arrangeVersion, setArrangeVersion] = useState(0);
  const [globalSearch, setGlobalSearch] = useState("");

  const gkw = globalSearch.trim().toLowerCase();
  const globalResults = gkw
    ? allApps.filter(
        a =>
          a.name.toLowerCase().includes(gkw) ||
          a.desc.toLowerCase().includes(gkw)
      )
    : [];

  useEffect(() => {
    try {
      localStorage.setItem(ICON_POS_KEY, JSON.stringify(iconPositions));
    } catch {
      /* ignore */
    }
  }, [iconPositions]);

  useEffect(() => {
    try {
      localStorage.setItem(WIN_SIZE_KEY, JSON.stringify(winSizes));
    } catch {
      /* ignore */
    }
  }, [winSizes]);

  useEffect(() => {
    try {
      localStorage.setItem(INSTALLED_KEY, JSON.stringify(installed));
    } catch {
      /* ignore */
    }
  }, [installed]);


  const [showDesktopOn, setShowDesktopOn] = useState(false);
  const foldedRef = useRef<string[]>([]);

  function focusWin(name: string) {
    zTopRef.current += 1;
    const z = zTopRef.current;
    setActiveWin(name);
    setWins(prev => {
      const w = prev[name];
      if (!w) return prev;
      return { ...prev, [name]: { ...w, minimized: false, zIndex: z } };
    });
  }

  function minimizeWin(name: string) {
    setWins(prev => {
      const w = prev[name];
      if (!w) return prev;
      return { ...prev, [name]: { ...w, minimized: true } };
    });
    setActiveWin(cur => (cur === name ? null : cur));
  }

  function closeWin(name: string) {
    setWins(prev => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setActiveWin(cur => (cur === name ? null : cur));
  }

  function toggleMax(name: string) {
    setWins(prev => {
      const w = prev[name];
      if (!w) return prev;
      return { ...prev, [name]: { ...w, maximized: !w.maximized } };
    });
  }

  function openApp(app: AppMeta) {
    const inst = installed[app.name];
    if (!inst) return;
    const expired = !!inst.expireAt && inst.expireAt < Date.now();
    const exist = wins[app.name];
    zTopRef.current += 1;
    const z = zTopRef.current;
    setActiveWin(app.name);
    if (exist) {
      setWins(prev => ({
        ...prev,
        [app.name]: { ...exist, minimized: false, zIndex: z, expired }
      }));
      return;
    }
    const savedSize = winSizes[app.name];
    const W = savedSize?.w ?? app.defaultSize?.w ?? 560;
    const H = savedSize?.h ?? app.defaultSize?.h ?? 380;
    const c = cascadeRef.current++ % 5;
    const x = Math.max(20, (window.innerWidth - W) / 2 - 120 + c * 34);
    const y = Math.max(20, (window.innerHeight - 44 - H) / 2 - 40 + c * 26);
    setWins(prev => ({
      ...prev,
      [app.name]: { app, minimized: false, maximized: false, zIndex: z, x, y, w: W, h: H, expired }
    }));
  }

  function handleGeometry(name: string, geo: { x: number; y: number; w: number; h: number }) {
    setWins(prev => {
      const w = prev[name];
      if (!w) return prev;
      return { ...prev, [name]: { ...w, x: geo.x, y: geo.y, w: geo.w, h: geo.h } };
    });
    setWinSizes(prev => ({ ...prev, [name]: { w: geo.w, h: geo.h } }));
  }

  function taskClick(name: string) {
    const w = wins[name];
    if (!w) return;
    if (w.minimized) focusWin(name);
    else if (activeWin === name) minimizeWin(name);
    else focusWin(name);
  }

  function toggleShowDesktop() {
    if (showDesktopOn) {
      const names = foldedRef.current;
      setWins(prev => {
        const next = { ...prev };
        names.forEach(k => {
          if (next[k]) next[k] = { ...next[k], minimized: false };
        });
        return next;
      });
      foldedRef.current = [];
      setShowDesktopOn(false);
    } else {
      const folded = Object.entries(wins)
        .filter(([, w]) => !w.minimized)
        .map(([k]) => k);
      if (folded.length === 0) return;
      foldedRef.current = folded;
      setWins(prev => {
        const next = { ...prev };
        folded.forEach(k => {
          if (next[k]) next[k] = { ...next[k], minimized: true };
        });
        return next;
      });
      setShowDesktopOn(true);
    }
  }

  function downloadApp(app: AppMeta) {
    if (app.needApply) {
      startApply(app, "install");
      return;
    }
    setInstalled(prev => ({ ...prev, [app.name]: {} }));
    addNotice(app.name, "应用已安装到桌面。");
  }

  function uninstallApp(name: string) {
    const app = allApps.find(a => a.name === name);
    if (app?.isCore) {
      addNotice(name, "系统核心应用，不可卸载。");
      return;
    }
    setInstalled(prev => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (wins[name]) closeWin(name);
    setSelectedIcon(cur => (cur === name ? null : cur));
    addNotice(name, "应用已卸载。");
  }

  function startApply(app: AppMeta, mode: "install" | "renew") {
    setApplyTarget(app);
    setApplyMode(mode);
    setApplyName("");
    setApplyPhone("");
    setApplyReason("");
    setApplyDays(30);
  }

  function submitApply() {
    const app = applyTarget;
    if (!app || !applyName.trim() || !applyPhone.trim() || !applyReason.trim()) return;
    const expireAt = Date.now() + applyDays * 86400000;
    setInstalled(prev => ({ ...prev, [app.name]: { expireAt } }));
    if (applyMode === "renew" && wins[app.name]) closeWin(app.name);
    setApplyTarget(null);
    addNotice(
      app.name,
      applyMode === "renew"
        ? `申请人 ${applyName.trim()}（${formatPhone(applyPhone)}）的权限已续期，有效期 ${applyDays} 天。`
        : `申请人 ${applyName.trim()}（${formatPhone(applyPhone)}）的申请已通过，应用已安装到桌面，有效期 ${applyDays} 天。`
    );
  }

  function handleIconCtxAct(act: "open" | "uninstall") {
    const name = iconCtx.name;
    setIconCtx(c => ({ ...c, open: false }));
    if (!name) return;
    if (act === "open") {
      const app = allApps.find(a => a.name === name);
      if (app) openApp(app);
    } else if (act === "uninstall") {
      uninstallApp(name);
    }
  }

  function handleIconDragEnd(name: string, pos: IconPos) {
    setIconPositions(prev => ({ ...prev, [name]: pos }));
  }

  function handleCtx(e: React.MouseEvent) {
    e.preventDefault();
    const iconEl = (e.target as HTMLElement).closest("[data-icon]");
    if (iconEl) {
      setIconCtx({
        open: true,
        x: Math.min(e.clientX, window.innerWidth - 180),
        y: Math.min(e.clientY, window.innerHeight - 164),
        name: iconEl.getAttribute("data-icon") || ""
      });
      return;
    }
    setIconCtx(c => ({ ...c, open: false }));
    setCtx({
      open: true,
      x: Math.min(e.clientX, window.innerWidth - 180),
      y: Math.min(e.clientY, window.innerHeight - 164)
    });
  }

  function handleCtxAct(act: string) {
    setCtx(c => ({ ...c, open: false }));
    if (act === "ai") {
      const aiApp = allApps.find(a => a.isAI);
      if (aiApp && installed[aiApp.name]) openApp(aiApp);
      else addNotice("AI 助手", "AI 助手尚未安装，请先在应用商店下载。");
    } else if (act === "minall") {
      setWins(prev => {
        const next: Record<string, WinState> = {};
        Object.entries(prev).forEach(([k, w]) => {
          next[k] = { ...w, minimized: true };
        });
        return next;
      });
      setActiveWin(null);
    } else if (act === "closeall") {
      setWins({});
      setActiveWin(null);
    } else if (act === "arrange") {
      setIconPositions({});
      setArrangeVersion(v => v + 1);
    } else if (act === "center") {
      const name = activeWin;
      if (!name) return;
      const w = wins[name];
      if (!w) return;
      const cx = Math.max(0, Math.round((window.innerWidth - w.w) / 2));
      const cy = Math.max(0, Math.round((window.innerHeight - 44 - w.h) / 2));
      setWins(prev => ({
        ...prev,
        [name]: { ...w, x: cx, y: cy, minimized: false, maximized: false }
      }));
    }
  }

  const pad = (n: number) => String(n).padStart(2, "0");
  const week = ["日", "一", "二", "三", "四", "五", "六"];
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const hmsStr = `${timeStr}:${pad(now.getSeconds())}`;
  const dateStr = `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())} 周${week[now.getDay()]}`;

  const calYear = calMonth.getFullYear();
  const calMon = calMonth.getMonth();
  const calFirstDay = (new Date(calYear, calMon, 1).getDay() + 6) % 7;
  const calDays = new Date(calYear, calMon + 1, 0).getDate();
  const calCells: (number | null)[] = [
    ...Array.from({ length: calFirstDay }, () => null),
    ...Array.from({ length: calDays }, (_, i) => i + 1)
  ];
  const isToday = (d: number) =>
    calYear === now.getFullYear() && calMon === now.getMonth() && d === now.getDate();
  const dutyFor = (d: number) => dutyRoster[(d - 1) % dutyRoster.length];
  const todayDuty = dutyFor(now.getDate());


  return (
    <div className={styles.root} data-theme={theme || undefined}>
      <ParticlesCanvas
        accentRgb={themeItem.rgb}
        brightRgb={brighten(themeItem.rgb)}
      />
      <div className={styles.bgGlow} />
      <div className={styles.grid} />
      <div className={styles.orbit}>
        <div className={styles.orbitRing} />
        <div className={styles.orbitRing} />
        <div className={styles.orbitRing} />
      </div>
      <div className={styles.stream1} />
      <div className={styles.stream2} />
      <div className={styles.stream3} />

      <div className={styles.desktop} onContextMenu={handleCtx}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <div>
            智能指挥中心
            <div className={styles.brandMeta}>
              DESKTOP CONSOLE · <span className={styles.liveDot} />SYSTEM ONLINE
            </div>
          </div>
        </div>

        <Desktop
          key={arrangeVersion}
          apps={desktopApps}
          positions={iconPositions}
          selectedIcon={selectedIcon}
          onSelect={setSelectedIcon}
          onOpen={openApp}
          onDragEnd={handleIconDragEnd}
        />

        <div className={styles.winLayer}>
          {Object.entries(wins).map(([name, w]) => (
            <Win
              key={name}
              app={w.app}
              state={w}
              active={activeWin === name && !w.minimized}
              onFront={() => focusWin(name)}
              onMinimize={() => minimizeWin(name)}
              onToggleMax={() => toggleMax(name)}
              onClose={() => closeWin(name)}
              onGeometry={geo => handleGeometry(name, geo)}
            >
              {w.expired ? (
                <ExpiredBody app={w.app} onReapply={() => startApply(w.app, "renew")} />
              ) : w.app.isAI ? (
                <ChatBody messages={messages} locked={locked} onSend={handleSend} />
              ) : w.app.isStore ? (
                <StoreBody
                  installed={installed}
                  onDownload={downloadApp}
                  onUninstall={uninstallApp}
                  onOpen={name => {
                    const target = allApps.find(a => a.name === name);
                    if (target) openApp(target);
                  }}
                />
              ) : w.app.isResearch ? (
                <ResearchForm onNotify={addNotice} />
              ) : (
                <ModuleBody app={w.app} />
              )}
            </Win>
          ))}
        </div>
      </div>


      <div className={styles.topRight}>
        <div className={styles.userWrap}>
          <button
            className={`${styles.userBtn} ${userPopOpen ? styles.open : ""}`}
            title="用户信息"
            onClick={e => {
              e.stopPropagation();
              setUserPopOpen(v => !v);
              setMenuOpen(false);
              setThemePopOpen(false);
              setCalendarOpen(false);
              setCtx(c => ({ ...c, open: false }));
            }}
          >
            <span className={styles.userAvatar}>O</span>
            <span className={styles.userName}>OPERATOR</span>
          </button>
          <div
            className={`${styles.userPop} ${userPopOpen ? styles.open : ""}`}
            onClick={e => e.stopPropagation()}
          >
            <div className={styles.userPopInfo}>
              <span className={styles.userAvatarBig}>O</span>
              <div>
                <div className={styles.userPopName}>OPERATOR</div>
                <div className={styles.userPopRole}>系统管理员 · Administrator</div>
              </div>
            </div>
            <button
              className={styles.logoutBtn}
              onClick={() => {
                setUserPopOpen(false);
                setLogoutConfirm(true);
              }}
            >
              退出系统
            </button>
          </div>
        </div>
        <div className={styles.notifyPanel} onClick={e => e.stopPropagation()}>
          <div className={styles.notifyHead}>
            <span>通知</span>
            <button
              className={styles.notifyClear}
              onClick={e => {
                e.stopPropagation();
                refreshMessages();
              }}
            >
              刷新
            </button>
            {notices.length > 0 && (
              <button
                className={styles.notifyClear}
                onClick={e => {
                  e.stopPropagation();
                  setNotices([]);
                }}
              >
                全部清除
              </button>
            )}
          </div>
          {notices.length === 0 ? (
            <div className={styles.notifyEmpty}>没有新通知</div>
          ) : (
            <div className={styles.notifyList}>
              {notices.map(n => (
                <div key={n.id} className={styles.noticeItem}>
                  <div className={styles.noticeInfo}>
                    <div className={styles.noticeTitle}>{n.title}</div>
                    <div className={styles.noticeBody}>{n.body}</div>
                  </div>
                  <span className={styles.noticeTime}>{n.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.taskbar}>
        <button
          className={`${styles.startBtn} ${menuOpen ? styles.open : ""}`}
          onClick={e => {
            e.stopPropagation();
            setMenuOpen(v => !v);
            setThemePopOpen(false);
            setCalendarOpen(false);

            setCtx(c => ({ ...c, open: false }));
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          智慧搜索
        </button>
        <div className={styles.tbDuty}>
          <span className={styles.tbDutyLabel}>当日值班：</span>
          {todayDuty.map(p => (
            <span key={p.name} className={styles.tbDutyPerson}>
              {p.name} <i>{formatPhone(p.phone)}</i>
            </span>
          ))}
        </div>
        <div className={styles.tasks}>
          {Object.entries(wins).map(([name, w]) => (
            <button
              key={name}
              className={`${styles.taskBtn} ${activeWin === name && !w.minimized ? styles.taskBtnActive : ""} ${w.minimized ? styles.taskBtnMin : ""}`}
              onClick={() => taskClick(name)}
            >
              <Icon name={w.app.icon} />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <div className={styles.themeWrap}>
          <button
            className={styles.themeBtn}
            title="切换主题色"
            onClick={e => {
              e.stopPropagation();
              setThemePopOpen(v => !v);
              setMenuOpen(false);
              setCalendarOpen(false);
              setCtx(c => ({ ...c, open: false }));
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
            </svg>
          </button>
          <div
            className={`${styles.themePop} ${themePopOpen ? styles.open : ""}`}
            onClick={e => e.stopPropagation()}
          >
            {themes.map(t => (
              <div
                key={t.key}
                className={`${styles.themeItem} ${theme === t.key ? styles.current : ""}`}
                onClick={e => {
                  e.stopPropagation();
                  setTheme(t.key);
                  setThemePopOpen(false);
                }}
              >
                <span className={styles.themeDot} style={{ background: t.color }} />
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`${styles.calendarPop} ${calendarOpen ? styles.open : ""}`}
          onClick={e => e.stopPropagation()}
        >
          <div className={styles.calTime}>
            <strong>{timeStr}</strong>
            <span>{dateStr.replace(" 周", " 星期")}</span>
          </div>

          <div className={styles.calHead}>
            <span className={styles.calTitle}>
              {calYear}年{calMon + 1}月
            </span>
            <div className={styles.calNav}>
              <button
                className={styles.calNavBtn}
                title="上一月"
                onClick={e => {
                  e.stopPropagation();
                  setCalMonth(new Date(calYear, calMon - 1, 1));
                }}
              >
                ‹
              </button>
              <button
                className={styles.calNavBtn}
                title="下一月"
                onClick={e => {
                  e.stopPropagation();
                  setCalMonth(new Date(calYear, calMon + 1, 1));
                }}
              >
                ›
              </button>
            </div>
          </div>
          <div className={styles.calGrid}>
            {["一", "二", "三", "四", "五", "六", "日"].map(w => (
              <span key={w} className={styles.calWeek}>
                {w}
              </span>
            ))}
            {calCells.map((d, i) =>
              d === null ? (
                <span key={`e${i}`} />
              ) : (
                <span
                  key={d}
                  className={`${styles.calCell} ${isToday(d) ? styles.calToday : ""}`}
                >
                  {d}
                  <span className={styles.calCellTip}>
                    {dutyFor(d).map(p => (
                      <span key={p.name} className={styles.calCellTipRow}>
                        <b>{p.name}</b>
                        <i>{formatPhone(p.phone)}</i>
                      </span>
                    ))}
                  </span>
                </span>
              )
            )}
          </div>
        </div>
        <button
          className={`${styles.tbClock} ${calendarOpen ? styles.open : ""}`}
          onClick={e => {
            e.stopPropagation();
            setCalendarOpen(v => !v);

            setThemePopOpen(false);
            setMenuOpen(false);
            setCtx(c => ({ ...c, open: false }));
            setCalMonth(new Date(now.getFullYear(), now.getMonth(), 1));
          }}
        >

          <div className={styles.tbTime}>{dateStr} {hmsStr}</div>
        </button>
        <button
          className={styles.showDesktop}
          title={showDesktopOn ? "还原窗口" : "显示桌面"}
          onClick={e => {
            e.stopPropagation();
            toggleShowDesktop();
          }}
        />
      </div>

      <div
        className={`${styles.globalSearchWrap} ${menuOpen ? styles.open : ""}`}
        onClick={e => e.stopPropagation()}
      >
        <input
          className={styles.globalSearch}
          type="text"
          value={globalSearch}
          placeholder="智慧搜索：输入应用名称或描述…"
          onChange={e => setGlobalSearch(e.target.value)}
          autoFocus
        />
        {globalResults.length > 0 && (
          <div className={styles.globalResults}>
            {globalResults.map(app => (
              <div
                key={app.name}
                className={styles.globalResultItem}
                onClick={() => {
                  if (installed[app.name]) openApp(app);
                  else
                    addNotice(
                      app.name,
                      "该应用尚未安装，请先在应用商店下载。"
                    );
                  setGlobalSearch("");
                  setMenuOpen(false);
                }}
              >
                <div className={styles.globalResultIcon}>
                  <Icon name={app.icon} />
                </div>
                <div className={styles.globalResultInfo}>
                  <div className={styles.globalResultName}>
                    {app.name}
                    {!installed[app.name] && (
                      <span className={styles.globalResultTag}>未安装</span>
                    )}
                  </div>
                  <div className={styles.globalResultDesc}>{app.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        className={`${styles.ctxMenu} ${ctx.open ? styles.open : ""}`}
        style={{ left: ctx.x, top: ctx.y }}
      >
        <div className={styles.ctxItem} onClick={() => handleCtxAct("ai")}>
          打开 AI 助手
        </div>
        {activeWin && (
          <div className={styles.ctxItem} onClick={() => handleCtxAct("center")}>
            窗口居中
          </div>
        )}
        <div className={styles.ctxItem} onClick={() => handleCtxAct("arrange")}>
          整理图标
        </div>
        <div className={styles.ctxItem} onClick={() => handleCtxAct("minall")}>
          全部最小化
        </div>
        <div
          className={`${styles.ctxItem} ${styles.danger}`}
          onClick={() => handleCtxAct("closeall")}
        >
          关闭全部窗口
        </div>
      </div>
      <div
        className={`${styles.ctxMenu} ${iconCtx.open ? styles.open : ""}`}
        style={{ left: iconCtx.x, top: iconCtx.y }}
      >
        {iconCtx.name && (
          <>
            <div className={styles.ctxItem} onClick={() => handleIconCtxAct("open")}>
              打开
            </div>
            {(() => {
              const target = allApps.find(a => a.name === iconCtx.name);
              return target && !target.isCore ? (
                <div
                  className={`${styles.ctxItem} ${styles.danger}`}
                  onClick={() => handleIconCtxAct("uninstall")}
                >
                  卸载
                </div>
              ) : null;
            })()}
          </>
        )}
      </div>
      {applyTarget && (
        <div className={styles.modalMask} onClick={() => setApplyTarget(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>
              {applyMode === "renew" ? "重新申请" : "申请下载"} · {applyTarget.name}
            </div>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>申请人</label>
              <input
                className={styles.modalInput}
                type="text"
                value={applyName}
                placeholder="请填写申请人姓名"
                onChange={e => setApplyName(e.target.value)}
              />
            </div>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>手机号</label>
              <input
                className={styles.modalInput}
                type="tel"
                value={applyPhone}
                placeholder="请填写 11 位手机号"
                maxLength={11}
                onChange={e => setApplyPhone(e.target.value.replace(/\D/g, "").slice(0, 11))}
              />
            </div>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>申请原因</label>
              <textarea
                className={styles.modalTextarea}
                value={applyReason}
                placeholder="请填写申请原因，如：项目联调需要 / 日常运维使用…"
                onChange={e => setApplyReason(e.target.value)}
              />
            </div>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>使用时间</label>
              <div className={styles.modalDays}>
                {[7, 30, 90, 365].map(d => (
                  <button
                    key={d}
                    className={`${styles.modalDayBtn} ${applyDays === d ? styles.modalDayCurrent : ""}`}
                    onClick={() => setApplyDays(d)}
                  >
                    {d} 天
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.modalBtn} onClick={() => setApplyTarget(null)}>
                取消
              </button>
              <button
                className={`${styles.modalBtn} ${styles.modalPrimary}`}
                disabled={
                  !applyName.trim() ||
                  !/^1\d{10}$/.test(applyPhone) ||
                  !applyReason.trim()
                }
                onClick={submitApply}
              >
                提交申请
              </button>
            </div>
          </div>
        </div>
      )}
      {logoutConfirm && (
        <div className={styles.modalMask} onClick={() => setLogoutConfirm(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>退出系统</div>
            <div className={styles.logoutText}>确定要退出智能指挥中心吗？</div>
            <div className={styles.modalActions}>
              <button className={styles.modalBtn} onClick={() => setLogoutConfirm(false)}>
                取消
              </button>
              <button
                className={`${styles.modalBtn} ${styles.modalPrimary}`}
                onClick={() => {
                  setLogoutConfirm(false);
                  setLoggedOut(true);
                }}
              >
                确定退出
              </button>
            </div>
          </div>
        </div>
      )}
      {loggedOut && (
        <div className={styles.logoutOverlay}>
          <div className={styles.logoutOverlayInner}>
            <div className={styles.logoutOverlayIcon}>O</div>
            <div className={styles.logoutOverlayTitle}>您已退出系统</div>
            <button className={styles.logoutOverlayBtn} onClick={() => window.location.reload()}>
              重新进入
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomeV3
