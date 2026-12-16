"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./factory.module.css";

type GalleryImage = { readonly src: string; readonly alt: string; readonly label: string };

export default function FactoryGallery({ title, images }: { title: string; images: readonly GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  return (
    <div className={styles.gallery} role="group" aria-label={`${title} photos`}>
      <div className={styles.mainImage} aria-live="polite" aria-atomic="true">
        <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(max-width: 760px) 100vw, 550px" className={styles.photo} />
      </div>
      <div className={styles.thumbnails}>
        {images.map((image, index) => (
          <button key={image.src} type="button" aria-label={`Show ${image.label.toLowerCase()} image for ${title}`} aria-pressed={active === index} onClick={() => setActive(index)} className={styles.thumbnail}>
            <Image src={image.src} alt="" fill sizes="110px" />
          </button>
        ))}
      </div>
    </div>
  );
}
