import { Component, type ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./index.module.less";

const CONTACT = "管理员";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error("页面发生异常：", error);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <div className={styles.error}>
        <div className={styles.code}>ERROR</div>
        <div className={styles.title}>系统运行异常</div>
        <div className={styles.desc}>
          页面出现未预期的错误，请联系{CONTACT}处理
        </div>
        <div className={styles.actions}>
          <button
            className={styles.btn}
            onClick={() => this.setState({ hasError: false })}
          >
            重试
          </button>
          <Link to="/" className={styles.btn}>
            返回首页
          </Link>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary

