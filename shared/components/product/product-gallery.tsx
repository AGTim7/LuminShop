/* eslint-disable @next/next/no-img-element -- Catalogue images include private routes and remote URLs. */
"use client";

import { Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";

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
  const viewer = useRef<HTMLDialogElement>(null);
  const src = images[selected] ?? image;
  const title = brand + " " + name;
  return (
    <div className="product-media">
      <button
        type="button"
        className="product-gallery"
        aria-label={"Увеличить фото " + title}
        aria-haspopup="dialog"
        onClick={() => viewer.current?.showModal()}
      >
        <img
          id="main-product-image"
          key={src}
          src={src}
          alt={title}
          width="500"
          height="600"
          fetchPriority="high"
        />
        <Maximize2 aria-hidden="true" />
      </button>
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((url, index) => (
            <button
              type="button"
              key={url + index}
              data-gallery={url}
              aria-pressed={selected === index}
              aria-label={`Фото ${index + 1}`}
              onClick={() => setSelected(index)}
            >
              <img src={url} alt="" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={viewer}
        className="product-viewer"
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        <button
          type="button"
          className="circle-control"
          aria-label="Закрыть фото"
          onClick={() => viewer.current?.close()}
        >
          <X aria-hidden="true" />
        </button>
        <img src={src} loading="lazy" alt={title} />
      </dialog>
    </div>
  );
}
