import type { AppMeta } from "../../types";
import styles from "./index.module.less";

interface ExpiredBodyProps {
  app: AppMeta;
  onReapply: () => void;
}

function ExpiredBody({ app, onReapply }: ExpiredBodyProps) {
  return (
    <div className={styles.expired}>
      <div className={styles.expiredIcon}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </div>
      <div className={styles.expiredTitle}>权限已到期</div>
      <div className={styles.expiredText}>
        「{app.name}」的使用权限已到期，如需继续使用，请重新申请。
      </div>
      <button className={styles.expiredBtn} onClick={onReapply}>
        重新申请
      </button>
    </div>
  );
}

export default ExpiredBody