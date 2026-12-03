import { useState } from 'react';
import styles from './index.module.less'
import {
  SyncOutlined,
} from '@ant-design/icons';
import { Spin } from 'antd';

interface NoticeItem {
  id: number;
  title: string;
  body: string;
  time: string;
}

const initialNotices: NoticeItem[] = [
  { id: 101, title: "告警中心", body: "3 号服务器 CPU 使用率超过 85%，请及时处理。", time: "10:24" },
  { id: 102, title: "审批流转", body: "「设备维修申请」已提交，等待你的审批。", time: "09:56" },
  { id: 103, title: "值班管理", body: "明日 08:00 值班交接，请提前确认排班。", time: "昨天" },
  { id: 104, title: "系统消息", body: "桌面控制台已更新至最新版本。", time: "昨天" }
];


function Messages() {
  const [loading, setLoading] = useState(false);
  const [notices, setNotices] = useState<NoticeItem[]>(initialNotices);

  function refreshMessages() {
    setLoading(true);
    setTimeout(() => {
      setNotices(initialNotices);
      setLoading(false);
    }, 600);
  }

  return (
    <Spin spinning={loading} className={styles.topRight} >
      <div className={styles.notifyPanel} onClick={e => e.stopPropagation()}>
        <div className={styles.notifyHead}>
          <div>
            <span>通知</span>
            <span className={styles.notifyClear} onClick={e => {
              e.stopPropagation();
              refreshMessages();
            }}>
              <SyncOutlined style={{ fontSize: '14px' }} />
            </span>
          </div>

          {notices.length > 0 && (
            <span
              className={styles.notifyClear}
              onClick={e => {
                e.stopPropagation();
                setNotices([]);
              }}
            >
              全部清除
            </span>
          )}
        </div>
        {notices.length === 0 ? (
          <div className={styles.notifyEmpty}>没有新通知</div>
        ) : (
          <div className={styles.notifyList}>
            {notices.map(n => (
              <div key={n.id} className={styles.noticeItem}>
                <div className={styles.noticeInfo}>
                  <div className={styles.noticeTitle}>{n.title}</div>
                  <div className={styles.noticeBody}>{n.body}</div>
                </div>
                <span className={styles.noticeTime}>{n.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Spin>
  )
}

export default Messages
