"use client";

import Image from "next/image";
import { EditableImage } from "@/components/cms/EditableImage";
import { useCMS } from "@/contexts/CMSContext";
import { useState } from "react";
import styles from "./factory.module.css";

type GalleryImage = { readonly src: string; readonly alt: string; readonly label: string };

export default function FactoryGallery({ factoryId, title, images }: { factoryId: string; title: string; images: readonly GalleryImage[] }) {
  const { isEditMode, getValue, getDisplayValue } = useCMS();
  const imagePath = (index: number) => `factories.${factoryId}.images.image${index + 1}`;
  const read = isEditMode ? getValue : getDisplayValue;
  const [active, setActive] = useState(0);
  const current = images[active];
  return (
    <div className={styles.gallery} role="group" aria-label={`${title} photos`}>
      <div className={styles.mainImage} aria-live="polite" aria-atomic="true">
        <EditableImage key={active} path={imagePath(active)} src={current.src} alt={current.alt} className={`h-full w-full object-cover ${styles.photo}`} />
      </div>
      <div className={styles.thumbnails}>
        {images.map((image, index) => (
          <button key={image.src} type="button" aria-label={`Show ${image.label.toLowerCase()} image for ${title}`} aria-pressed={active === index} onClick={() => setActive(index)} className={styles.thumbnail}>
            <Image src={read<string>(imagePath(index), image.src)} alt="" fill sizes="110px" />
          </button>
        ))}
      </div>
    </div>
  );
}
