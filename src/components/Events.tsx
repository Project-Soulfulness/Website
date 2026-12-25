"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing } from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import { events, eventDateParts, eventsLive, eventsSurprise, surpriseDays, surpriseDatesText } from "@/lib/content";
import SurpriseCard from "@/components/SurpriseCard";

export default function Events() {
  const ref = useReveal<HTMLElement>();

  if (eventsSurprise) {
    return (
      <section id="events" ref={ref} className="bg-paper scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">New Year Weekend · Surprise Events</span>
              <h2 className="mt-3 font-serif font-semibold text-3xl lg:text-5xl text-ink">New Year, new surprises&hellip;</h2>
              <p className="mt-3 text-base text-muted">
                Kick off the year with Project Soulfulness on {surpriseDatesText}. Save the dates — the events are a surprise, revealing soon.
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
            >
              View Events <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {surpriseDays.map((day, i) => (
              <Link key={day.date} href="/events" className={`reveal delay-${i + 1} block transition hover:-translate-y-1`}>
                <SurpriseCard {...day} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="events" ref={ref} className="bg-paper scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">{eventsLive ? "Upcoming Events" : "Events · Coming Soon"}</span>
            <h2 className="mt-3 font-serif font-semibold text-3xl lg:text-5xl text-ink">Join, Learn, Connect</h2>
            <p className="mt-3 text-base text-muted">
              {eventsLive
                ? <>New Year weekend: games, comedy, music and more on Saturday 2 January from 5:30 PM — then bike riding on Sunday morning.</>
                : <>Our first gatherings are on the way. Here&apos;s a taste of what we&apos;re planning.</>}
            </p>
          </div>
          {eventsLive ? (
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
            >
              View All Events <ArrowRight size={16} />
            </Link>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95 hover:-translate-y-0.5"
            >
              <BellRing size={16} /> Get Notified
            </Link>
          )}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {events.slice(0, 4).map((ev, i) => {
            const d = eventDateParts(ev.date);
            return (
              <Link key={ev.slug} href={`/events#${ev.slug}`} className={`reveal delay-${i + 1} group block overflow-hidden rounded-3xl bg-paper shadow-[0_8px_30px_rgba(0,187,101,0.12)] border border-black/5 transition hover:-translate-y-1`}>
                <article>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={ev.image} alt={ev.title} fill style={{ objectPosition: ev.imagePosition }} className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
                    {eventsLive ? (
                      <time dateTime={ev.date} className="absolute left-4 top-4 flex flex-col items-center rounded-xl bg-paper px-3 py-1.5 text-center leading-tight shadow">
                        <span className="text-[10px] font-semibold tracking-wider text-muted">{d.day}</span>
                        <span className="text-xl font-bold text-ink">{d.date}</span>
                        <span className="text-[10px] font-semibold tracking-wider text-magenta">{d.month}</span>
                      </time>
                    ) : (
                      <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-magenta shadow">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-base text-ink group-hover:text-forest transition-colors">{ev.title}</h3>
                    <p className="mt-1 text-sm text-muted">{ev.tagline}</p>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
