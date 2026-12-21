/* eslint-disable @next/next/no-img-element -- Preserve the reference image layout and source URL. */
"use client";

import { useState } from "react";

export function ProductGallery({
  image,
  images,
  brand,
  name,
}: {
  image: string;
  images: string[];
  brand: string;
  name: string;
}) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="product-media">
      <div className="product-gallery">
        <span className="eyebrow">{`${brand} · Lumin`}</span>
        <img
          id="main-product-image"
          src={images[selected] ?? image}
          alt={brand + " " + name}
          width="500"
          height="600"
          fetchPriority="high"
        />
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((src, index) => (
            <button
              key={src + index}
              type="button"
              data-gallery={src}
              aria-pressed={selected === index}
              aria-label={`Фото ${index + 1}`}
              onClick={() => setSelected(index)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
