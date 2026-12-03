import React from 'react'
import styles from './index.module.less'
import { Icon, allApps,  } from "../../shared";

function Search() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [globalSearch, setGlobalSearch] = React.useState('');
    const gkw = globalSearch.trim().toLowerCase();
    const globalResults = gkw
      ? allApps.filter(
        a =>
          a.name.toLowerCase().includes(gkw) ||
          a.desc.toLowerCase().includes(gkw)
      )
      : [];
      
  return (
    <React.Fragment>
      <div
        className={`${styles.startBtn} ${menuOpen ? styles.open : ""}`}
        onClick={e => {
          e.stopPropagation();
          console.log("menuOpen", menuOpen);
          setMenuOpen(!menuOpen);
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
                  alert(
                      app.name+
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
                    {true && (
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
    </React.Fragment>
  )
}

export default Search
