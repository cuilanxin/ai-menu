import { Link } from "react-router-dom";
import styles from "./index.module.less";

function NotFound() {
  return (
    <div className={styles.notFound}>
      <div className={styles.code}>404</div>
      <div className={styles.title}>信号丢失 · 页面未找到</div>
      <div className={styles.desc}>请求的路径不在指挥系统覆盖范围内</div>
      <Link to="/" className={styles.btn}>
        返回首页
      </Link>
    </div>
  );
}

export default NotFound

