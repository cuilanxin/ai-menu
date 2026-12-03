import React from 'react'

function CTXMenu() {
  return (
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
  )
}

export default CTXMenu
