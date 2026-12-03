import React from 'react'
import Search from './Search'
import styles from './index.module.less'

function FooterTaskbar() {
  return (
    <div className={styles.taskbar}>
      <Search  />
      
    </div>
  )
}

export default FooterTaskbar
