import { useCallback, useRef, useState } from "react";
import type { ChatMessage } from "@/types";
import MatrixCanvas from "./components/MatrixCanvas";
import TopBar from "./components/TopBar";
import AppGrid from "./components/AppGrid";
import ChatPanel from "./components/ChatPanel";
import styles from "./index.module.less";

let nextId = 1;

function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "ai",
      text: "指挥系统已就绪。我是 AI 助手，可为你查询数据、处理告警、调度模块。请下达指令。",
      typing: false,
      cursor: true
    }
  ]);
  const [locked, setLocked] = useState(false);
  const lockRef = useRef(false);

  const addMsg = useCallback((role: ChatMessage["role"], text: string) => {
    setMessages(prev => [
      ...prev,
      { id: nextId++, role, text, typing: false, cursor: false }
    ]);
  }, []);

  const mockReply = useCallback((text: string) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setLocked(true);
    const id = nextId++;
    setMessages(prev => [
      ...prev,
      { id, role: "ai", text: "", typing: true, cursor: false }
    ]);
    setTimeout(() => {
      let i = 0;
      const timer = setInterval(() => {
        i++;
        const done = i >= text.length;
        setMessages(prev =>
          prev.map(m =>
            m.id === id
              ? { ...m, text: text.slice(0, i), typing: false, cursor: !done }
              : m
          )
        );
        if (done) {
          clearInterval(timer);
          setTimeout(() => {
            setMessages(prev =>
              prev.map(m => (m.id === id ? { ...m, cursor: false } : m))
            );
            lockRef.current = false;
            setLocked(false);
          }, 600);
        }
      }, 24);
    }, 800);
  }, []);

  const handleSend = useCallback(
    (text: string) => {
      addMsg("user", text);
      mockReply("指令已接收，正在解析。当前为演示环境，接入后端后我将基于业务数据为你提供分析结果。");
    },
    [addMsg, mockReply]
  );

  const handleOpen = useCallback(
    (app: { name: string }) => {
      addMsg("user", "打开「" + app.name + "」");
      mockReply("指令已确认，正在加载「" + app.name + "」模块…");
    },
    [addMsg, mockReply]
  );

  return (
    <>
      <MatrixCanvas />
      <div className={styles.bgGlow}></div>
      <div className={styles.radar}>
        <div className={styles.radarSweep}></div>
      </div>
      <div className={styles.scanline}></div>
      <div className={styles.shell}>
        <TopBar />
        <main className={styles.main}>
          <section className={`${styles.panel} ${styles.corner} ${styles.apps}`}>

            <AppGrid onOpen={handleOpen} />
          </section>
          <section className={`${styles.panel} ${styles.corner} ${styles.chat}`}>
            <ChatPanel messages={messages} locked={locked} onSend={handleSend} />
          </section>
        </main>
      </div>
    </>
  );
}

export default Home

