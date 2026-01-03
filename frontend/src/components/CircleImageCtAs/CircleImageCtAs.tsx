// "use client"

import styles from './CircleImageCtAs.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'
import Image from "@/utils/ImageLoader/ImageLoader";

interface CircleImageCtAsProps {
  content?: any; // Replace 'any' with the appropriate type
}

export default function CircleImageCtAs({content}: CircleImageCtAsProps) {
  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        {content?.ctas?.map((cta: any, index: number) => (
          <div key={`cta-${index}`} className={styles.cta}>
            <div className={styles.image_mask}>
              <Image
                className={styles.image}
                src={cta.image?.asset?._ref}
                alt={cta.image?.alt || "Image"}
              />
              </div>
              <div>
                <h5>{cta.title}</h5>
                <p>{cta.desc}</p>
              </div>
            </div>
        ))}
      </div>
    </div></InViewAnim>
  );
}