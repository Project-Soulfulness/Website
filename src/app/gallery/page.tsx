import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryPhotos from "@/components/GalleryPhotos";
import { galleryAlbums } from "@/lib/gallery";

export const metadata: Metadata = {
  title:       "Gallery — Moments from Our Events",
  description: "Photos and videos from past Project Soulfulness events: live music, puppy cuddles, laughter and new friends at our Christmas Celebrations in Mysuru.",
  alternates:  { canonical: "/gallery" },
  openGraph: {
    title:       "Gallery · Project Soulfulness",
    description: "Photos and videos from our past events.",
    type:        "website",
    url:         "/gallery",
    images:      [{ url: "/gallery/christmas-2026/group-photo.jpg", width: 1280, height: 960, alt: "Guests together at the Project Soulfulness Christmas Celebrations" }],
  },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="bg-paper pt-40 lg:pt-52 pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <header className="hero-in max-w-2xl">
            <span className="eyebrow">Gallery · Past Events</span>
            <h1 className="mt-3 font-serif font-semibold text-4xl lg:text-6xl text-ink">Moments we made together</h1>
            <p className="mt-5 text-base lg:text-lg leading-relaxed text-muted">
              Real people, real laughter. A look back at our gatherings, and a peek at what your next evening
              with us could feel like.
            </p>
          </header>

          {galleryAlbums.map((album) => (
            <section key={album.folder} id={album.folder} className="mt-14 scroll-mt-32" aria-labelledby={`g-${album.folder}`}>
              <h2 id={`g-${album.folder}`} className="flex items-center gap-4 font-serif font-semibold text-2xl lg:text-3xl text-ink">
                {album.title}
                <span className="h-px flex-1 bg-forest/20" aria-hidden="true" />
              </h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2"><CalendarDays size={16} className="flex-shrink-0 text-forest" />{album.date}</li>
                <li className="flex items-center gap-2"><MapPin size={16} className="flex-shrink-0 text-forest" />{album.place}</li>
              </ul>
              <p className="mt-3 text-base text-muted">{album.intro}</p>

              <h3 className="mb-5 mt-10 font-serif font-semibold text-xl text-ink">Photos</h3>
              <GalleryPhotos folder={album.folder} photos={album.photos} />

              {album.videos.length > 0 && (
                <>
                  <h3 className="mb-5 mt-10 font-serif font-semibold text-xl text-ink">Videos</h3>
                  <ul className="grid max-w-3xl gap-6 sm:grid-cols-2">
                    {album.videos.map((v) => (
                      <li key={v.file}>
                        <video
                          controls
                          playsInline
                          preload="none"
                          width={v.width}
                          height={v.height}
                          poster={`/gallery/${album.folder}/${v.file}-poster.jpg`}
                          aria-label={v.caption}
                          className="h-auto w-full rounded-3xl bg-ink shadow-lg"
                        >
                          <source src={`/gallery/${album.folder}/${v.file}.mp4`} type="video/mp4" />
                          Your browser can&apos;t play this video.
                        </video>
                        <p className="mt-3 text-sm text-muted">{v.caption}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          ))}

          <aside className="mt-20 rounded-3xl bg-ink px-7 py-10 lg:px-12 text-center text-white">
            <h2 className="font-serif font-semibold text-2xl lg:text-3xl">Be in the next photo</h2>
            <p className="mt-3 text-white/80 max-w-lg mx-auto">Come solo or bring a friend. See what we&apos;re planning next.</p>
            <Link href="/events" className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              See upcoming events <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
