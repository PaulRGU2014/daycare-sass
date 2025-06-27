// "use client"

import styles from "./FullPageHero.module.scss";
import InViewAnim from "./../../utils/InViewAnim/InViewAnim";
import Image from "@/utils/ImageLoader/ImageLoader";

interface FullPageHeroProps {
  content: any; // Replace 'any' with the appropriate type
}

export default function FullPageHero({ content }: FullPageHeroProps) {
  // console.log(content);
  return (
    <InViewAnim>
      <div
        className={`${styles.component} ${styles[content.gradient]} ${styles[content.text_align]} ${content.is_full_height === false ? styles.halfHeight : ""}`}
      >
        <div className={styles.media} aria-label="Media Content">
          {content.media_source === "file" && content.image?.asset && (
            <Image
              src={content.image.asset._ref}
              alt={content.title}
              className={styles.image}
              priority={true}
            />
          )}
          {content.media_source === "vdoID" && content.vdoID && (
            <ServerVideoPlayer videoId={content.vdoID} />
          )}
          {/* Optionally handle the "url" case for media_url if needed */}
        </div>
        <div className={styles.wrapper}>
          <div className={styles.content}>
            <h3 tabIndex={0}>{content.title}</h3>
            <h5 tabIndex={0}>{content.subtitle}</h5>
          </div>
        </div>
      </div>
    </InViewAnim>
  );
}

function ServerVideoPlayer({ videoId }: { videoId: string }) {
  const videoUrl = `https://player.vimeo.com/video/${videoId}`;
  const thumbnailUrl = `https://vumbnail.com/${videoId}.jpg`; // Replace with the actual thumbnail URL

  return (
    <div
      className={styles.reactPlayer}
      style={{
        backgroundImage: `url(${thumbnailUrl})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
      aria-label="Video Player"
    >
      <iframe
        src={`${videoUrl}?background=1&autoplay=1&loop=1&byline=0&title=0&playsinline=1&controls=0`}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        title="Vimeo Video Player"
        className={`${styles.iframeHidden} ${styles.iframeVisible}`} // Apply both classes
      ></iframe>
    </div>
  );
}
