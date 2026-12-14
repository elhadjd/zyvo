'use client';

import { useState } from 'react';
import ProductScreenshot from './ProductScreenshot';
import type { ModuleImageSet } from '@/data/module-images';

interface ModuleGalleryProps {
  images: ModuleImageSet;
  priority?: boolean;
}

export default function ModuleGallery({ images, priority = false }: ModuleGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items =
    images.galleryItems && images.galleryItems.length > 0
      ? images.galleryItems
      : (images.gallery.length > 0 ? images.gallery : [images.hero]).map((src, idx) => ({
          src,
          alt: idx === 0 ? images.alt : `${images.alt} — screen ${idx + 1}`,
          caption: undefined,
        }));
  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div className="space-y-4">
      <ProductScreenshot
        src={activeItem.src}
        alt={activeItem.alt}
        caption={activeItem.caption}
        variant="gallery"
        priority={priority}
      />

      {items.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative shrink-0 w-28 h-[70px] rounded-lg overflow-hidden border-2 transition-all ${
                index === activeIndex
                  ? 'border-brand-primary dark:border-brand-accent ring-2 ring-brand-primary/20 opacity-100'
                  : 'border-gray-200 dark:border-gray-700 opacity-75 hover:opacity-100'
              }`}
              aria-label={item.caption ?? item.alt}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              <img
                src={item.src}
                alt={item.alt}
                title={item.caption ?? item.alt}
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
