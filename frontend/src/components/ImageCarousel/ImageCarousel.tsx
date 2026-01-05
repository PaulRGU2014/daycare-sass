"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "./ImageCarousel.module.scss";
import InViewAnim from "./../../utils/InViewAnim/InViewAnim";
import Image from "@/utils/ImageLoader/ImageLoader";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface ImageCarouselProps {
  content?: any; // Replace 'any' with the appropriate type
}

export default function ImageCarousel({ content }: ImageCarouselProps) {
  // State for tracking window width and carousel activation
  const [windowWidth, setWindowWidth] = useState<number>(0);
  const [isCarouselActive, setIsCarouselActive] = useState<boolean>(false);

  // Get images array and memoize to avoid recreating on each render
  const images = useMemo(() => content?.Images ?? [], [content]);
  const imageCount = images.length;

  // Create duplicated slides for smooth looping when carousel is active
  const slidesToRender = useMemo(() => {
    if (!isCarouselActive || imageCount === 0) {
      return images;
    }

    // Triple the slides for smooth infinite loop
    // This ensures there are always enough slides for seamless transitions
    const duplicatedSlides = [...images, ...images, ...images];

    return duplicatedSlides;
  }, [images, imageCount, isCarouselActive]);

  // Function to determine if carousel should be active based on screen size and image count
  const shouldActivateCarousel = (width: number, count: number): boolean => {
    if (width > 768) {
      // Desktop: activate only if more than 3 images
      return count > 3;
    } else if (width > 350) {
      // Tablet: activate only if more than 2 images
      return count > 2;
    } else {
      // Mobile: activate only if more than 1 image
      return count > 1;
    }
  };

  // Effect to handle window resize and initial setup
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
      setIsCarouselActive(shouldActivateCarousel(width, imageCount));
    };

    // Initial setup
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, [imageCount]);

  // Conditionally initialize Embla carousel only when active
  const [emblaRef, emblaApi] = useEmblaCarousel(
    isCarouselActive
      ? {
          loop: true,
          dragFree: false,
          containScroll: "trimSnaps",
        }
      : {
          watchDrag: false,
        },
    isCarouselActive
      ? [Autoplay({ delay: 3000, stopOnInteraction: false })]
      : []
  );

  return (
    <InViewAnim>
      <div className={styles.component}>
        <div className={styles.wrapper}>
          <div className={styles.inner}>
            {isCarouselActive ? (
              // Render as carousel with duplicated slides
              <div className={styles.carousel} ref={emblaRef}>
                <div className={styles.slides}>
                  {slidesToRender.map((image: any, index: number) => {
                    // Generate unique keys for duplicated slides
                    // Use modulo to get original image index, then add cycle info
                    const originalIndex = index % imageCount;
                    const cycleNumber = Math.floor(index / imageCount);
                    const uniqueKey = `slide-${originalIndex}-cycle-${cycleNumber}`;

                    return (
                      <Image
                        key={uniqueKey}
                        className={styles.slide}
                        src={image?.asset?._ref}
                        alt={image?.alt || "Image"}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              // Render as static images (original images only)
              <div className={styles.staticGrid}>
                {images.map((image: any, index: number) => (
                  <Image
                    key={`static-${index}`}
                    className={styles.staticSlide}
                    src={image?.asset?._ref}
                    alt={image?.alt || "Image"}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </InViewAnim>
  );
}
