"use client";

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCampaignGallery } from "@/shared/hooks";
import type { Campaign } from "@/shared/config";

function numberLabel(value: number) {
  return String(value).padStart(2, "0");
}

export function CampaignGallery({ slides }: { slides: Campaign[] }) {
  const { active, setActive, step, gestures } = useCampaignGallery(slides.length);
  if (!slides.length)
    return (
      <section className="campaign-empty">
        <h1>Парфюмерия Lumin</h1>
        <Link className="btn" href="/perfume/">
          Открыть каталог
        </Link>
      </section>
    );
  const current = slides[active];
  return (
    <section
      className="campaign"
      aria-label="Выбор Lumin"
      aria-roledescription="Карусель"
      {...gestures}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="campaign-art" aria-hidden="true">
        {slides.map(({ id, image, color }, index) => (
          <div
            key={id}
            className="campaign-frame"
            data-current={active === index}
            style={{ backgroundColor: color }}
          >
            <Image
              src={image}
              alt=""
              width={1672}
              height={941}
              unoptimized
              draggable={false}
              loading="eager"
              fetchPriority={index === 0 ? "high" : "low"}
            />
          </div>
        ))}
      </div>
      <div className="campaign-content" aria-live="polite" aria-atomic="true">
        <div key={current.id} className="campaign-copy">
          <p className="campaign-brand">{current.brand}</p>
          <h1 aria-label={current.name}>
            {Array.from(current.name).map((letter, i) => (
              <span
                key={i}
                style={{
                  animationDelay: i * 27 + "ms",
                  width: letter === " " ? ".23em" : undefined,
                }}
                aria-hidden="true"
              >
                {letter === " " ? "\u00a0" : letter}
              </span>
            ))}
          </h1>
          <p className="campaign-description">{current.description}</p>
          <Link href={current.url} className="campaign-link">
            Открыть аромат <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="campaign-controls">
        {slides.length > 1 && (
          <div className="campaign-steps">
            <button
              className="circle-control"
              aria-label="Предыдущий аромат"
              onClick={() => step(-1)}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              className="circle-control"
              aria-label="Следующий аромат"
              onClick={() => step(1)}
            >
              <ArrowRight aria-hidden="true" />
            </button>
            <div className="campaign-index" aria-hidden="true">
              {numberLabel(active + 1)}
              <span>
                <i
                  style={{
                    width: 100 / slides.length + "%",
                    transform: "translateX(" + active * 100 + "%)",
                  }}
                />
              </span>
              <span>{numberLabel(slides.length)}</span>
            </div>
          </div>
        )}
        <a className="campaign-scroll" href="#popular" aria-label="Перейти к подборке">
          <ArrowDown aria-hidden="true" />
        </a>
        {slides.length > 1 && (
          <div className="campaign-picker">
            {slides.map((slide, index) => (
              <button
                type="button"
                aria-label={slide.name}
                key={slide.id}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                <Image
                  src={slide.image}
                  unoptimized
                  alt=""
                  width={80}
                  height={90}
                  draggable={false}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
