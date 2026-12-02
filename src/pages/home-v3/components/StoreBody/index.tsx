import { useState } from "react";
import { Icon, allApps } from "../../shared";
import type { AppMeta, InstalledInfo } from "../../types";
import styles from "./index.module.less";

interface StoreBodyProps {
  installed: Record<string, InstalledInfo>;
  onDownload: (app: AppMeta) => void;
  onUninstall: (name: string) => void;
  onOpen: (name: string) => void;
}

type StoreFilter = "all" | "uninstalled" | "installed";

function fmtExpire(ts: number): string {
  const d = new Date(ts);
  return `${d.getMonth() + 1}.${d.getDate()}`;
}

function StoreBody({ installed, onDownload, onUninstall, onOpen }: StoreBodyProps) {
  const [tab, setTab] = useState<"all" | "installed">("all");
  const [keyword, setKeyword] = useState("");
  const [filter, setFilter] = useState<StoreFilter>("uninstalled");

  const kw = keyword.trim().toLowerCase();
  const matchKw = (app: AppMeta) =>
    !kw ||
    app.name.toLowerCase().includes(kw) ||
    app.desc.toLowerCase().includes(kw);

  const list =
    tab === "installed"
      ? allApps.filter(a => installed[a.name] && matchKw(a))
      : allApps.filter(a => {
          if (filter === "uninstalled" && installed[a.name]) return false;
          if (filter === "installed" && !installed[a.name]) return false;
          return matchKw(a);
        });

  function statusText(app: AppMeta): string {
    const inst = installed[app.name];
    if (!inst) return "未安装";
    if (inst.expireAt) {
      return inst.expireAt < Date.now() ? "已到期" : `权限至 ${fmtExpire(inst.expireAt)}`;
    }
    return "永久有效";
  }

  function emptyText(): string {
    if (kw) return "没有匹配的应用，换个关键字试试。";
    if (tab === "installed") return "还没有已下载的应用，去「全部应用」看看吧。";
    if (filter === "uninstalled") return "所有应用都已下载。";
    return "没有匹配的应用。";
  }

  return (
    <div className={styles.store}>
      <div className={styles.storeTabs}>
        <button
          className={`${styles.storeTab} ${tab === "all" ? styles.storeTabActive : ""}`}
          onClick={() => setTab("all")}
        >
          全部应用
        </button>
        <button
          className={`${styles.storeTab} ${tab === "installed" ? styles.storeTabActive : ""}`}
          onClick={() => setTab("installed")}
        >
          已下载
        </button>
      </div>
      <div className={styles.storeSearchRow}>
        <input
          className={styles.storeSearch}
          type="text"
          value={keyword}
          placeholder="搜索应用名称或描述，可搜已下载与未下载…"
          onChange={e => setKeyword(e.target.value)}
        />
        {tab === "all" && (
          <div className={styles.storeFilters}>
            {(
              [
                ["all", "全部"],
                ["uninstalled", "未下载"],
                ["installed", "已下载"]
              ] as [StoreFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                className={`${styles.storeFilterBtn} ${filter === key ? styles.storeFilterActive : ""}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={styles.storeList}>
        {list.map(app => {
          const inst = installed[app.name];
          const expired = !!inst?.expireAt && inst.expireAt < Date.now();
          return (
            <div key={app.name} className={styles.storeEntry}>
              <div className={styles.storeIcon}>
                <Icon name={app.icon} />
              </div>
              <div className={styles.storeInfo}>
                <div className={styles.storeName}>
                  {app.name}
                  {app.isCore && <span className={styles.storeCore}>系统</span>}
                  {app.needApply && <span className={styles.storeApply}>需申请</span>}
                </div>
                <div className={styles.storeDesc}>{app.desc}</div>
                <div className={`${styles.storeStatus} ${expired ? styles.storeExpired : ""}`}>
                  {statusText(app)}
                </div>
              </div>
              <div className={styles.storeActions}>
                {!inst ? (
                  <button
                    className={`${styles.storeBtn} ${styles.storeBtnPrimary}`}
                    onClick={() => onDownload(app)}
                  >
                    {app.needApply ? "申请下载" : "下载"}
                  </button>
                ) : (
                  <>
                    <button className={styles.storeBtn} onClick={() => onOpen(app.name)}>
                      打开
                    </button>
                    {!app.isCore && (
                      <button
                        className={`${styles.storeBtn} ${styles.storeBtnDanger}`}
                        onClick={() => onUninstall(app.name)}
                      >
                        卸载
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
        {list.length === 0 && <div className={styles.storeEmpty}>{emptyText()}</div>}
      </div>
    </div>
  );
}

export default StoreBody