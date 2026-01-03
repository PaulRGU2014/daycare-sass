// "use client";

import styles from "./GlassLand.module.scss";
import InViewAnim from "./../../utils/InViewAnim/InViewAnim";

export default function GlassLand() {
  return (
    <div className={styles.component}>
      <div className={styles.wrapper}>
        <div className={styles.tree}></div>
      </div>
    </div>
  );
}
