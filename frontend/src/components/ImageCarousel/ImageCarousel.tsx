"use client"

import { useCallback, useEffect, useState } from 'react'
import styles from './ImageCarousel.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'
import Image from "@/utils/ImageLoader/ImageLoader";
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

interface ImageCarouselProps {
  content?: any; // Replace 'any' with the appropriate type
}

type UseAutoplayType = {
  autoplayIsPlaying: boolean
  toggleAutoplay: () => void
  onAutoplayButtonClick: (callback: () => void) => void
}


export default function ImageCarousel({content}: ImageCarouselProps) {
  console.log('ImageCarousel content:', content);
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay()])

  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        <div className={styles.carousel} ref={emblaRef}>
          <div className={styles.slides}>
            {content?.Images?.map((image: any, index: number) => (
                <Image 
                  key={index}
                  className={styles.slide}
                  src={image?.asset?._ref} 
                  alt={image?.alt || 'Image'} 
                />
            ))}
          </div>
        </div>
      </div>
    </div></InViewAnim>
  );
}