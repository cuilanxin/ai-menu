import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/types";
import styles from "./index.module.less";

interface ChatPanelProps {
  messages: ChatMessage[];
  locked: boolean;
  onSend: (text: string) => void;
}

function Bubble({ msg }: { msg: ChatMessage }) {
  if (msg.typing) {
    return (
      <div className={`${styles.bubble} ${styles.typing}`}>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div>
    );
  }
  return (
    <div className={styles.bubble}>
      {msg.text}
      {msg.cursor && <span className={styles.cursor}></span>}
    </div>
  );
}

function ChatPanel({
  messages,
  locked,
  onSend
}: ChatPanelProps) {
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function send() {
    const text = input.trim();
    if (!text || locked) return;
    setInput("");
    onSend(text);
  }

  return (
    <>
      <div className={styles.chatHeader}>
        <span className={styles.chatTitle}>AI 助手</span>
        <span className={styles.chatModel}>GLM · 在线</span>
      </div>
      <div className={styles.chatBody} ref={bodyRef}>
        {messages.map(m => (
          <div key={m.id} className={`${styles.msg} ${styles[m.role]}`}>
            <span className={styles.msgTag}>
              {m.role === "ai" ? "AI" : "操作员"}
            </span>
            <Bubble msg={m} />
          </div>
        ))}
      </div>
      <div className={styles.chatInput}>
        <input
          type="text"
          value={input}
          placeholder="输入指令或问题，回车发送…"
          autoComplete="off"
          autoFocus
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") send();
          }}
        />
        <button
          className={styles.sendBtn}
          title="发送"
          disabled={locked}
          onClick={send}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </>
  );
}

export default ChatPanel

