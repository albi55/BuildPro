"use client";

const PORTFOLIO_MEDIA: Record<string, { type: "video" | "image"; src: string }> = {
  "Roofing":              { type: "video", src: "/videos/roofing-shingles.mp4" },
  "Siding":               { type: "video", src: "/videos/siding-chimney.mp4" },
  "Masonry":              { type: "video", src: "/videos/masonry-steps.mp4" },
  "Bathrooms":            { type: "video", src: "/videos/renovation-bathroom.mp4" },
  "Chimneys":             { type: "image", src: "/images/chimney-fireplace.jpg" },
  "Foundations":          { type: "video", src: "/videos/masonry-concrete.mp4" },
  "Renovations":          { type: "video", src: "/videos/renovation-stairs.mp4" },
  "Commercial":           { type: "video", src: "/videos/roofing-install.mp4" },
  "Decks & Patios":       { type: "video", src: "/videos/deck-lakefront.mp4" },
  "Additions":            { type: "video", src: "/videos/deck-composite.mp4" },
};

type Props = {
  categories: readonly string[];
  projectCounts: Record<string, string>;
};

export default function PortfolioGallery({ categories, projectCounts }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.filter((cat) => PORTFOLIO_MEDIA[cat]).map((cat) => {
        const media = PORTFOLIO_MEDIA[cat];
        return (
          <div key={cat} className="group relative rounded-xl sm:rounded-2xl overflow-hidden lift cursor-pointer">
            <div className="aspect-[4/3] bg-slate-900 relative overflow-hidden">
              {media?.type === "video" ? (
                <video
                  src={media.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : media?.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={media.src}
                  alt={cat}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : null}

              {/* Default overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-xl">{cat}</h3>
                <p className="text-gold text-sm font-semibold mt-1">
                  {projectCounts[cat] || "20+"} Projects
                </p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h3 className="font-bold text-xl mb-1">{cat}</h3>
                  <p className="text-gold text-sm font-semibold mb-2">
                    {projectCounts[cat] || "20+"} Completed Projects
                  </p>
                  <p className="text-sm text-slate-300">Premium craftsmanship backed by our 25-year warranty.</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
