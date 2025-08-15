"use client"

import styles from './BasicHero.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'

interface BasicHeroProps {

  content: {
    title: string;
    subtitle: string;
  }
}

export default function BasicHero({content}: BasicHeroProps) {
  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.left}></div>
      <div className={styles.right}></div>
      <div className={styles.wrapper}>
        <h2>{content.title}</h2>
        <h5>{content.subtitle}</h5>
      </div>
    </div></InViewAnim>
  );
}