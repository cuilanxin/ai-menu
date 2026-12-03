import styles from './index.module.less'
import { dutyRoster } from '../../mock'
import { formatPhone } from '../../utils'


/**
 * 值班人员组件
 */
function OnDutyPersonnel() {
  const now = new Date()
  const today = now.getDate()
  const todayDuty = dutyRoster[(today - 1) % dutyRoster.length]

  return (
    <div className={styles.tbDuty}>
      <span className={styles.tbDutyLabel}>当日值班：</span>
      {todayDuty.map(p => (
        <span key={p.name} className={styles.tbDutyPerson}>
          {p.name} <i>{formatPhone(p.phone)}</i>
        </span>
      ))}
    </div>
  )
}

export default OnDutyPersonnel
