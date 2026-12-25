"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/lib/gallery";

/* Photo wall for one album. Clicking a photo opens it full screen, with next/previous
   buttons, arrow keys and swipe. Escape or a click outside the photo closes it. */
export default function GalleryPhotos({ folder, photos }: { folder: string; photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const photo  = isOpen ? photos[index] : null;

  const step  = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = previous; };
  }, [isOpen]);

  const button = "absolute z-10 grid h-12 w-12 place-items-center rounded-full bg-black/50 text-white transition hover:bg-forest focus-visible:outline-2 focus-visible:outline-white";

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3 xl:columns-4">
        {photos.map((p, i) => (
          <li key={p.file} className="mb-3 break-inside-avoid sm:mb-5">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open photo: ${p.caption}`}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-md sm:rounded-3xl focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <Image
                src={`/gallery/${folder}/${p.file}-thumb.jpg`}
                alt={p.caption}
                width={p.width}
                height={p.height}
                className="h-auto w-full transition duration-700 group-hover:scale-105"
                sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, 50vw"
              />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-left text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
                {p.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => { if (!(e.target as HTMLElement).closest("img, button, figcaption")) close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft")  step(-1);
        }}
        onTouchStart={(e) => { touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 text-white backdrop:bg-black/60"
      >
        {photo && index !== null && (
          <>
            <figure className="flex h-full w-full flex-col items-center justify-center gap-3 px-3 py-16 sm:px-20">
              <Image
                key={photo.file}
                src={`/gallery/${folder}/${photo.file}.jpg`}
                alt={photo.caption}
                width={photo.width}
                height={photo.height}
                loading="eager"
                className="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-xl"
              />
              <figcaption aria-live="polite" className="text-center text-sm text-white/90">
                {photo.caption} <span className="text-white/60">· {index + 1} of {photos.length}</span>
              </figcaption>
            </figure>
            <button type="button" onClick={close} aria-label="Close photo" className={`${button} right-3 top-3`}><X size={22} /></button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${button} left-3 top-1/2 -translate-y-1/2`}><ChevronLeft size={24} /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${button} right-3 top-1/2 -translate-y-1/2`}><ChevronRight size={24} /></button>
          </>
        )}
      </dialog>
    </>
  );
}
