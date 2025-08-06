"use client"

import styles from './BasicHero.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'

interface BasicHeroProps {

  content: {
    title: string;
  }
}

export default function BasicHero({content}: BasicHeroProps) {
  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        <h5>{content.title}</h5>
      </div>
    </div></InViewAnim>
  );
}