"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

export function FeaturedRail({ children }: { children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const track = row.current;
    if (!track || track.children.length < 2) return;
    const width =
      track.children[1].getBoundingClientRect().left -
      track.children[0].getBoundingClientRect().left;
    const end = track.scrollWidth - track.clientWidth;
    let left = track.scrollLeft + direction * width;
    if (direction > 0 && track.scrollLeft >= end - 2) left = 0;
    if (direction < 0 && track.scrollLeft < 2) left = end;
    track.scrollTo({ left });
  }
  return (
    <section id="popular" aria-labelledby="featured-title" className="store-section">
      <div className="store-heading">
        <h2 id="featured-title">Выбор Lumin</h2>
        <div className="rail-controls">
          <button
            className="circle-control"
            aria-label="Назад по подборке"
            onClick={() => move(-1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            className="circle-control"
            aria-label="Вперёд по подборке"
            onClick={() => move(1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={row} className="featured-rail">
        {children}
      </div>
    </section>
  );
}
