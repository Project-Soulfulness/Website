"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { heroGallery } from "@/lib/content";

/* Where each card sits by its distance from the front card (0). Anything further back stays hidden behind. */
const layers = [
  { x: 0,  y: 0,  rotate: -2, scale: 1,    opacity: 1 },
  { x: 18, y: -6, rotate: 5,  scale: 0.94, opacity: 1 },
  { x: 34, y: -2, rotate: 10, scale: 0.88, opacity: 0.9 },
];

/* The last card in the stack: a link to the full gallery. */
const moreCard = { src: "/gallery/christmas-2026/full-house-thumb.jpg", caption: "See more moments", position: "50% 75%", more: true };
const cards = [...heroGallery.map((img) => ({ ...img, more: false })), moreCard];

export default function PhotoStack() {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const n = cards.length;
  const go = (step: number) => setIndex((i) => (i + step + n) % n);

  return (
    <div>
      <div
        className="relative aspect-[4/3] w-full max-w-[19rem] sm:max-w-[21rem]"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Moments from Project Soulfulness"
      >
        {cards.map((img, i) => {
          const depth = (i - index + n) % n;
          const l = layers[Math.min(depth, layers.length - 1)];
          const hidden = depth >= layers.length;
          return (
            <figure
              key={img.src}
              className="absolute inset-0 overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-xl transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{
                zIndex:    n - depth,
                opacity:   hidden ? 0 : l.opacity,
                transform: `translate(${l.x}px, ${l.y}px) rotate(${l.rotate}deg) scale(${l.scale})`,
              }}
              inert={depth !== 0}
            >
              <Image src={img.src} alt={img.more ? "" : img.caption} fill draggable={false} className="object-cover" style={{ objectPosition: img.position }} sizes="(min-width:640px) 336px, 304px" />
              {img.more && (
                <Link href="/gallery" className="group absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/65 text-white transition hover:bg-ink/75 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-forest">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-forest shadow-lg transition group-hover:scale-110"><Images size={26} aria-hidden="true" /></span>
                  <span className="font-serif text-2xl font-semibold">More photos</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90">Open the gallery <ArrowRight size={16} aria-hidden="true" /></span>
                </Link>
              )}
            </figure>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-4 max-w-[19rem] sm:max-w-[21rem]">
        <button
          onClick={() => go(-1)}
          className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full border-2 border-forest text-forest transition hover:bg-forest hover:text-white"
          aria-label="Previous photo"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="min-w-0 flex-1 text-center">
          <p className="truncate font-hand text-2xl leading-none text-forest" aria-live="polite">{cards[index].caption}</p>
          <div className="mt-2 flex justify-center gap-1.5">
            {cards.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setIndex(i)}
                className="h-1.5 rounded-full transition-all"
                style={{ width: i === index ? 18 : 6, background: i === index ? "var(--color-forest)" : "color-mix(in srgb, var(--color-forest) 25%, transparent)" }}
                aria-label={`Show photo ${i + 1}: ${img.caption}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => go(1)}
          className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest text-white shadow-md transition hover:brightness-95"
          aria-label="Next photo"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
