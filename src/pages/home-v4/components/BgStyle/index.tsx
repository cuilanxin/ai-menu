import React from 'react'
import ParticlesCanvas from './ParticlesCanvas'
import styles from './index.module.less'
import { brighten } from "../../shared";
import { ThemeItem } from '../../types';

function BgStyle(props: { themeItem: ThemeItem }) {
  const { themeItem } = props;

  return (
    <React.Fragment>
      <ParticlesCanvas
        accentRgb={themeItem.rgb}
        brightRgb={brighten(themeItem.rgb)}
      />

      <div className={styles.bgGlow} />
      <div className={styles.grid} />
      <div className={styles.orbit}>
        <div className={styles.orbitRing} />
        <div className={styles.orbitRing} />
        <div className={styles.orbitRing} />
      </div>
      <div className={styles.stream1} />
      <div className={styles.stream2} />
      <div className={styles.stream3} />
    </React.Fragment>
  )
}

export default BgStyle