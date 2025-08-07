"use client"

import styles from './ImageCarousel.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'

interface ImageCarouselProps {
  content?: any; // Replace 'any' with the appropriate type
}

export default function ImageCarousel({content}: ImageCarouselProps) {
  console.log('ImageCarousel content:', content);
  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        <h5>ImageCarousel</h5>
      </div>
    </div></InViewAnim>
  );
}