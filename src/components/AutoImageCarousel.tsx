"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type ImageItem = { src: string; alt: string };

type Props = {
  images: readonly ImageItem[];
  interval?: number;
  sizes?: string;
  className?: string;
  showDots?: boolean;
};

// Auto-rotating image carousel with a soft cross-fade.
// Pauses when the user hovers so they can study the current image.
export default function AutoImageCarousel({
  images,
  interval = 4000,
  sizes = "(max-width: 1024px) 100vw, 40vw",
  className = "",
  showDots = true,
}: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [paused, images.length, interval]);

  if (images.length === 0) return null;

  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-slate-100 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {images.map((img, i) => (
        <div
          key={img.src}
          aria-hidden={i !== index}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes}
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {showDots && images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              onClick={() => setIndex(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                i === index ? "bg-white w-4" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
