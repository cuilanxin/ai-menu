import { useRef } from "react";
import { Icon } from "../../shared";
import type { AppMeta, IconPos } from "../../types";
import styles from "./index.module.less";

interface DesktopProps {
  apps: AppMeta[];
  positions: Record<string, IconPos>;
  selectedIcon: string | null;
  onSelect: (name: string) => void;
  onOpen: (app: AppMeta) => void;
  onDragEnd: (name: string, pos: IconPos) => void;
}

function Desktop({ apps, positions, selectedIcon, onSelect, onOpen, onDragEnd }: DesktopProps) {
  const suppressClickRef = useRef<string | null>(null);

  function defaultIconPos(index: number): IconPos {
    const stepY = 90;
    const perCol = Math.max(1, Math.floor((window.innerHeight - 110) / stepY));
    const col = Math.floor(index / perCol);
    const row = index % perCol;
    return { x: 18 + col * 104, y: 76 + row * stepY };
  }

  function startIconDrag(name: string, index: number) {
    return (e: React.MouseEvent) => {
      const el = e.currentTarget as HTMLElement;
      const startX = e.clientX;
      const startY = e.clientY;
      const orig = positions[name] ?? defaultIconPos(index);
      let moved = false;
      function mv(ev: MouseEvent) {
        if (!moved && Math.abs(ev.clientX - startX) + Math.abs(ev.clientY - startY) > 4) {
          moved = true;
        }
        if (!moved) return;
        const x = Math.max(0, Math.min(orig.x + ev.clientX - startX, window.innerWidth - 100));
        const y = Math.max(0, Math.min(orig.y + ev.clientY - startY, window.innerHeight - 130));
        el.style.left = x + "px";
        el.style.top = y + "px";
      }
      function up() {
        document.removeEventListener("mousemove", mv);
        document.removeEventListener("mouseup", up);
        if (moved) {
          suppressClickRef.current = name;
          onDragEnd(name, { x: el.offsetLeft, y: el.offsetTop });
        }
      }
      document.addEventListener("mousemove", mv);
      document.addEventListener("mouseup", up);
    };
  }

  return (
    <div className={styles.icons}>
      {apps.map((app, i) => {
        const pos = positions[app.name] ?? defaultIconPos(i);
        return (
          <div
            key={app.name}
            data-icon={app.name}
            className={`${styles.deskIcon} ${selectedIcon === app.name ? styles.selected : ""}`}
            style={{ left: pos.x, top: pos.y }}
            onMouseDown={startIconDrag(app.name, i)}
            onClick={e => {
              e.stopPropagation();
              if (suppressClickRef.current === app.name) {
                suppressClickRef.current = null;
                return;
              }
              onSelect(app.name);
            }}
            onDoubleClick={e => {
              e.stopPropagation();
              if (suppressClickRef.current === app.name) {
                suppressClickRef.current = null;
                return;
              }
              onOpen(app);
            }}
          >
            <div className={styles.deskIconFigure}>
              <Icon name={app.icon} />
            </div>
            <div className={styles.deskIconLabel} title={app.name}>
              {app.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Desktop