"use client"

import styles from './CircleImageCtAs.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'

interface CircleImageCtAsProps {
  content?: any; // Replace 'any' with the appropriate type
}

export default function CircleImageCtAs({content}: CircleImageCtAsProps) {
  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        <h5>CircleImageCTAs</h5>
      </div>
    </div></InViewAnim>
  );
}