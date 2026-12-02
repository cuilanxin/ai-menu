import { useRef } from "react";
import type { ReactNode } from "react";
import { WIN_MIN_H, WIN_MIN_W, Icon } from "../../shared";
import type { AppMeta, WinState } from "../../types";
import styles from "./index.module.less";

interface WinGeometry {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface WinProps {
  app: AppMeta;
  state: WinState;
  active: boolean;
  onFront: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  onClose: () => void;
  onGeometry: (geo: WinGeometry) => void;
  children: ReactNode;
}

function Win({ app, state, active, onFront, onMinimize, onToggleMax, onClose, onGeometry, children }: WinProps) {
  const elRef = useRef<HTMLDivElement | null>(null);

  function startDrag(e: React.MouseEvent) {
    if ((e.target as HTMLElement).closest("button")) return;
    const el = elRef.current!;
    if (!el || state.maximized) return;
    e.preventDefault();
    const sx = e.clientX - el.offsetLeft;
    const sy = e.clientY - el.offsetTop;
    function mv(ev: MouseEvent) {
      const x = Math.max(-el.offsetWidth + 140, Math.min(ev.clientX - sx, window.innerWidth - 140));
      const y = Math.max(0, Math.min(ev.clientY - sy, window.innerHeight - 84));
      el.style.left = x + "px";
      el.style.top = y + "px";
    }
    function up() {
      onGeometry({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
      document.removeEventListener("mousemove", mv);
      document.removeEventListener("mouseup", up);
    }
    document.addEventListener("mousemove", mv);
    document.addEventListener("mouseup", up);
  }

  function isAtDragLimit(el: HTMLDivElement): boolean {
    const w = el.offsetWidth;
    const x = el.offsetLeft;
    const y = el.offsetTop;
    return (
      x <= -(w - 140) + 1 ||
      x >= window.innerWidth - 140 - 1 ||
      y >= window.innerHeight - 84 - 1
    );
  }

  function startResize(dir: "l" | "r" | "b" | "se") {
    return (e: React.MouseEvent) => {
      const el = elRef.current!;
      if (!el || state.maximized) return;
      if (isAtDragLimit(el)) return;
      e.preventDefault();
      e.stopPropagation();
      const sw = el.offsetWidth;
      const sh = el.offsetHeight;
      const origLeft = el.offsetLeft;
      const sx = e.clientX;
      const sy = e.clientY;
      function mv(ev: MouseEvent) {
        if (dir === "l") {
          const rightEdge = origLeft + sw;
          const left = Math.max(
            0,
            Math.min(origLeft + (ev.clientX - sx), rightEdge - WIN_MIN_W)
          );
          el.style.left = left + "px";
          el.style.width = rightEdge - left + "px";
        }
        if (dir === "r" || dir === "se") {
          const w = Math.max(WIN_MIN_W, Math.min(sw + ev.clientX - sx, window.innerWidth - el.offsetLeft));
          el.style.width = w + "px";
        }
        if (dir === "b" || dir === "se") {
          const h = Math.max(WIN_MIN_H, Math.min(sh + ev.clientY - sy, window.innerHeight - 44 - el.offsetTop));
          el.style.height = h + "px";
        }
      }
      function up() {
        onGeometry({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
        document.removeEventListener("mousemove", mv);
        document.removeEventListener("mouseup", up);
      }
      document.addEventListener("mousemove", mv);
      document.addEventListener("mouseup", up);
    };
  }

  return (
    <div
      ref={elRef}
      className={`${styles.win} ${active ? styles.active : ""} ${state.maximized ? styles.max : ""}`}
      style={{
        left: state.x,
        top: state.y,
        width: state.w,
        height: state.h,
        zIndex: state.zIndex,
        display: state.minimized ? "none" : undefined
      }}
      onMouseDown={onFront}
    >
      <div className={styles.bar} onMouseDown={startDrag}>
        <div className={styles.barIcon}>
          <Icon name={app.icon} />
        </div>
        <div className={styles.barTitle}>{app.name}</div>
        <div className={styles.barActions}>
          <button className={styles.winBtn} data-tip="最小化" onClick={onMinimize}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <button className={styles.winBtn} data-tip="最大化" onClick={onToggleMax}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <rect x="5" y="5" width="14" height="14" />
            </svg>
          </button>
          <button className={`${styles.winBtn} ${styles.close}`} data-tip="关闭" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      <div className={styles.winBody}>{children}</div>
      <div className={styles.resizeL} onMouseDown={startResize("l")} />
      <div className={styles.resizeR} onMouseDown={startResize("r")} />
      <div className={styles.resizeB} onMouseDown={startResize("b")} />
      <div className={styles.resizeSe} onMouseDown={startResize("se")} />
    </div>
  );
}

export default Win