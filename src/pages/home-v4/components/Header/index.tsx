import styles from './index.module.less'
import UserAvatar from './UserAvatar';


function Header() {

  return (
    <div className={styles.desktop}>
      <div className={styles.brand}>
        <div className={styles.brandMark}>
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
        <div>
          智能指挥中心
          <div className={styles.brandMeta}>
            DESKTOP CONSOLE · <span className={styles.liveDot} />SYSTEM ONLINE
          </div>
        </div>
      </div>

      <UserAvatar />
    </div>
  )
}

export default Header
