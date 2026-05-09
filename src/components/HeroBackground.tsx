"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type ImageItem = { src: string; alt: string };

type Props = {
  images: readonly ImageItem[];
  interval?: number;
};

// Absolute-fill rotating background for landing-page heroes.
// Pairs with a dark navy overlay so content on top stays readable.
// Matches the homepage Hero treatment.
export default function HeroBackground({ images, interval = 5000 }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  if (images.length === 0) return null;

  return (
    <>
      {/* Rotating images */}
      <div className="absolute inset-0" aria-hidden="true">
        {images.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            <Image
              src={img.src}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      {/* Dark overlays for legibility */}
      <div className="absolute inset-0 bg-navy/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/60" />
    </>
  );
}
