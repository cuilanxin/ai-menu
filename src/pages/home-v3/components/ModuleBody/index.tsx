import { statsMap } from "../../shared";
import type { AppMeta } from "../../types";
import styles from "./index.module.less";

function ModuleBody({ app }: { app: AppMeta }) {
  const stats = statsMap[app.name] || [];
  return (
    <div className={styles.mod}>
      <div className={styles.modHead}>
        <span className={styles.modName}>{app.name}</span>
        <span className={styles.modDesc}>// {app.desc}</span>
      </div>
      <div className={styles.statRow}>
        {stats.map(([label, value]) => (
          <div key={label} className={styles.stat}>
            <div className={styles.statLabel}>{label}</div>
            <div className={styles.statValue}>{value}</div>
          </div>
        ))}
      </div>
      <div className={styles.barLine}>
        <div className={styles.barMeta}>
          <span>模块负载</span>
          <span>62%</span>
        </div>
        <div className={styles.barTrack}>
          <div className={styles.barFill} style={{ width: "62%" }} />
        </div>
      </div>
      <div className={styles.modFoot}>
        <span className={styles.liveDot} />
        模块已挂载 · 接入后端后展示详细业务数据
      </div>
    </div>
  );
}

export default ModuleBody