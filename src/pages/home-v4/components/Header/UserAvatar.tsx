import { useState } from 'react';
import styles from './index.module.less'
import Modal from '../Modal';


function UserAvatar() {
  const [userPopOpen, setUserPopOpen] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  return (
    <div>
      <div className={styles.userWrap}>
        <span
          className={`${styles.userBtn} ${userPopOpen ? styles.open : ""}`}
          title="用户信息"
          onClick={e => {
            e.stopPropagation();
            setUserPopOpen(v => !v);
          }}
        >
          <span className={styles.userAvatar}>O</span>
          <span className={styles.userName}>OPERATOR</span>
        </span>
        <div
          className={`${styles.userPop} ${userPopOpen ? styles.open : ""}`}
          onClick={e => {
            e.stopPropagation()
            console.log('user pop click')
            setUserPopOpen(true)
          }}
        >
          <div className={styles.userPopInfo}>
            <span className={styles.userAvatarBig}>O</span>
            <div>
              <div className={styles.userPopName}>OPERATOR</div>
              <div className={styles.userPopRole}>系统管理员 · Administrator</div>
            </div>
          </div>
          <button
            className={styles.logoutBtn}
            onClick={() => {
              setUserPopOpen(false);
              setLogoutConfirm(true);
            }}
          >
            退出系统
          </button>
        </div>
      </div>
      
      <Modal 
        open={logoutConfirm}
        onCancel={() => setLogoutConfirm(false)}
        title="退出系统"
        children={'确定要退出智能指挥中心吗？'}
        confirmText="确定退出"
        onConfirm={() => {
          setLogoutConfirm(false)
        }}
      />
    </div>
  )
}

export default UserAvatar
