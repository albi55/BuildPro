"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type MediaItem = {
  type: "video" | "image";
  src: string;
  label: string;
};

function VideoCard({ item }: { item: MediaItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [interacted, setInteracted] = useState(false);

  const handleClick = () => {
    const v = videoRef.current;
    if (!v) return;
    setInteracted(true);
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div
      className="relative overflow-hidden rounded-xl bg-slate-900 cursor-pointer group aspect-video"
      onClick={handleClick}
    >
      <video
        ref={videoRef}
        src={item.src}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />

      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-3">
        <p className="text-white text-xs sm:text-sm font-medium">{item.label}</p>
      </div>

      {/* Mute toggle — only after user interacts */}
      {interacted && (
        <button
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            const v = videoRef.current;
            if (!v) return;
            v.muted = !v.muted;
            setMuted(v.muted);
          }}
        >
          {muted ? (
            <VolumeX className="w-4 h-4 text-white" />
          ) : (
            <Volume2 className="w-4 h-4 text-white" />
          )}
        </button>
      )}
    </div>
  );
}

function ImageCard({ item }: { item: MediaItem }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-slate-900 aspect-video">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.label}
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-3">
        <p className="text-white text-xs sm:text-sm font-medium">{item.label}</p>
      </div>
    </div>
  );
}

export default function ServiceMediaGallery({ media }: { media: readonly MediaItem[] }) {
  if (!media || media.length === 0) return null;

  return (
    <section className="py-10 sm:py-14 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-lg font-bold text-white mb-4 sm:mb-6">
          See Our Work
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-5">
          {media.map((item, i) =>
            item.type === "video" ? (
              <VideoCard key={`${item.src}-${i}`} item={item} />
            ) : (
              <ImageCard key={`${item.src}-${i}`} item={item} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
