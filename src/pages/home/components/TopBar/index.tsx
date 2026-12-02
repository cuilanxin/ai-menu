import { useEffect, useState } from "react";
import styles from "./index.module.less";

const WEEK = ["日", "一", "二", "三", "四", "五", "六"];

const DUTY_STAFF = [
  { name: "王建国", phone: "138 0013 8000" },
  { name: "刘志强", phone: "139 1074 5621" }
];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function TopBar() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className={styles.topbar}>
      <div className={styles.duty}>
        <span className={styles.dutyLabel}>今日值班</span>
        {DUTY_STAFF.map(staff => (
          <span key={staff.name} className={styles.dutyStaff}>
            {staff.name}
            <span className={styles.dutyPhone}>{staff.phone}</span>
          </span>
        ))}
      </div>
      <div className={styles.brand}>
        <div className={styles.logoMark}>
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
        <div className={styles.title}>数侦指挥中心</div>
      </div>
      <div className={styles.meta}>
        <span>
          <span className={styles.liveDot}></span>系统在线
        </span>
        <span className={styles.clock}>
          {pad(now.getHours())}:{pad(now.getMinutes())}:{pad(now.getSeconds())}
        </span>
        <span>
          {now.getFullYear()}.{pad(now.getMonth() + 1)}.{pad(now.getDate())} 周
          {WEEK[now.getDay()]}
        </span>
      </div>
    </header>
  );
}

export default TopBar

