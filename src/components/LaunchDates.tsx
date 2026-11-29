"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarHeart, MapPin, MessageCircle, Navigation } from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import { Butterfly, Leaf } from "@/components/Decor";
import { eventDateParts, events, formatEventTime, launchDates, whatsappLink } from "@/lib/content";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Whole days from today (visitor's local date) to an ISO date; computed after mount so server and browser agree. */
function daysUntil(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const now = new Date();
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
}

function longDate(iso: string) {
  return `${WEEKDAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()]}, ${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
}

/* The launch programme: events on a launch date or the morning after, grouped by day. */
function programme() {
  const days = new Set(launchDates.flatMap((l) => {
    const next = new Date(`${l.date}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    return [l.date, next.toISOString().slice(0, 10)];
  }));
  const byDay = new Map<string, typeof events>();
  for (const ev of events) if (days.has(ev.date)) byDay.set(ev.date, [...(byDay.get(ev.date) ?? []), ev]);
  return [...byDay.entries()];
}

export default function LaunchDates() {
  const ref = useReveal<HTMLElement>();
  const [days, setDays] = useState<number[] | null>(null);

  useEffect(() => {
    const update = () => setDays(launchDates.map((l) => daysUntil(l.date)));
    update();
    const t = setInterval(update, 60 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  // Once the grand launch has passed, the section has done its job.
  if (days && days[days.length - 1] < 0) return null;

  const venue = launchDates.find((l) => l.venue)?.venue;
  const schedule = programme();
  const remind = whatsappLink(
    `Hi Project Soulfulness! Please remind me about the ${launchDates.map((l) => `${l.label} on ${Number(l.date.slice(8))} ${MONTHS[Number(l.date.slice(5, 7)) - 1]}`).join(" and the ")}.`,
  );

  return (
    <section id="launch" ref={ref} className="bg-paper scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-6 pb-12">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-cream px-6 py-10 sm:px-10 lg:px-14 lg:py-14 ring-1 ring-forest/15 shadow-[0_12px_40px_rgba(0,187,101,0.12)]">
          {/* soft brand-colour glows and line-art, as elsewhere on the site */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-forest-tint/70 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-magenta-tint/60 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute right-8 top-8 h-9 w-11 rotate-12 opacity-80" aria-hidden="true"><Butterfly color="var(--color-magenta)" /></div>
          <div className="pointer-events-none absolute bottom-8 left-[46%] hidden h-7 w-7 -rotate-12 lg:block" aria-hidden="true"><Leaf /></div>

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            {/* ── Left: headline, date, programme, actions ── */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-magenta-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-magenta ring-1 ring-magenta/15">
                <CalendarHeart size={15} /> Save the Date{launchDates.length > 1 ? "s" : ""}
              </span>
              <h2 className="mt-4 whitespace-nowrap font-serif font-semibold text-[1.4rem] min-[380px]:text-2xl sm:text-3xl lg:text-4xl leading-tight text-ink">We&apos;re opening our doors</h2>
              <p className="mt-1 font-hand text-2xl lg:text-3xl text-forest">Come celebrate with us!</p>

              {launchDates.map((l, i) => {
                const d = eventDateParts(l.date);
                const left = days?.[i];
                return (
                  <div key={l.label} className="mt-6 flex items-center gap-5 rounded-3xl bg-paper p-4 pr-6 shadow-[0_8px_30px_rgba(0,187,101,0.12)] ring-1 ring-black/5">
                    <time dateTime={l.date} className="flex shrink-0 flex-col items-center rounded-2xl bg-forest px-4 py-2 text-center leading-tight text-white shadow-lg shadow-forest/25">
                      <span className="text-[11px] font-semibold tracking-wider text-white/85">{d.day}</span>
                      <span className="text-4xl font-bold">{d.date}</span>
                      <span className="text-[11px] font-semibold tracking-wider">{d.month} {d.year}</span>
                    </time>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-2xl font-semibold text-magenta">{l.label}</h3>
                        {left !== undefined && left >= 0 && (
                          <span className="rounded-full bg-magenta px-3 py-0.5 text-xs font-semibold text-white">
                            {left === 0 ? "Today!" : left === 1 ? "Tomorrow" : `${left} days to go`}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{l.note}</p>
                    </div>
                  </div>
                );
              })}

              {schedule.length > 0 && (
                <div className="mt-6 rounded-3xl bg-paper px-4 sm:px-6 py-5 ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,187,101,0.10)]">
                  <p className="text-center font-hand text-3xl leading-none text-magenta">On the programme</p>
                  {schedule.map(([date, list], di) => (
                    <div key={date} className={di > 0 ? "mt-4 border-t border-dashed border-forest/30 pt-4" : "mt-4"}>
                      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">{longDate(date)}</p>
                      <ul className="mt-2 space-y-1.5">
                        {list.map((ev) => (
                          <li key={ev.slug}>
                            <Link href={`/events#${ev.slug}`} className="group flex items-baseline gap-1.5 sm:gap-2 text-[0.8rem] sm:text-sm">
                              <span className="font-serif text-[0.95rem] sm:text-base font-semibold text-ink transition group-hover:text-magenta">{ev.title}</span>
                              <span className="min-w-4 flex-1 translate-y-[-3px] border-b-2 border-dotted border-forest/30" aria-hidden="true" />
                              {ev.start && (
                                <span className="shrink-0 font-semibold tabular-nums text-forest">
                                  {formatEventTime(ev.start)}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={remind}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-forest/25 transition hover:-translate-y-0.5 hover:brightness-95"
                >
                  <MessageCircle size={16} /> Remind me on WhatsApp
                </a>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
                >
                  See the full programme <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* ── Right: venue map ── */}
            {venue && (
              <div className="relative">
                <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] overflow-hidden blob-a bg-forest-soft shadow-xl ring-4 ring-paper">
                  <iframe
                    src={venue.embedUrl}
                    title={`Map showing ${venue.name}`}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="relative -mt-10 mx-3 sm:mx-8 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-paper p-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-magenta-soft text-magenta">
                    <MapPin size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Venue</p>
                    <p className="font-semibold text-ink leading-snug">{venue.name}</p>
                  </div>
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white transition hover:brightness-95"
                  >
                    <Navigation size={14} /> Directions
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
