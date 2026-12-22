import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, CalendarDays, Clock, MapPin, Sparkles, Backpack, Heart, Ticket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SurpriseCard, { surpriseFullDate } from "@/components/SurpriseCard";
import { contact, events, eventDateParts, eventsLive, eventsSurprise, surpriseDays, surpriseDatesText, eventTimeLabel, formatPrice, passFor, siteUrl, whatsappLink, type EventItem } from "@/lib/content";

export const metadata: Metadata = eventsSurprise ? {
  title:       "Surprise Events — 2 & 3 January 2027",
  description: "Project Soulfulness is back on Saturday 2 and Sunday 3 January 2027. The events are a surprise — revealing soon. Get notified on WhatsApp.",
  alternates:  { canonical: "/events" },
  openGraph: {
    title:       "Surprise events at Project Soulfulness · 2 & 3 Jan",
    description: "Save the dates — the line-up is a surprise, revealing soon.",
    type:        "website",
    url:         "/events",
  },
} : eventsLive ? {
  title:       "Christmas Celebrations — 19 & 20 December 2026",
  description: "Christmas Celebrations at Project Soulfulness, Saturday 19 December 2026 from 5:30 PM: French bull time, talk with strangers, fun games, snacks, group singing and a laughter session — plus a Zumba class and healthy breakfast on Sunday 20 December.",
  alternates:  { canonical: "/events" },
  openGraph: {
    title:       "Christmas Celebrations at Project Soulfulness · 19 & 20 Dec",
    description: "French bull time, talk with strangers, fun games, snacks, group singing and laughter — plus Sunday Zumba and a healthy breakfast.",
    type:        "website",
    url:         "/events",
  },
} : {
  title:       "Events — Coming Soon",
  description: "Project Soulfulness events are coming soon: stand-up comedy nights, discussion circles, workshops, inspirational talks and mindful brunches. Get notified when we launch.",
  alternates:  { canonical: "/events" },
  openGraph: {
    title:       "Events at Project Soulfulness — Coming Soon",
    description: "Comedy nights, workshops, talks and community circles are on the way.",
    type:        "website",
    url:         "/events",
  },
};

const notifyHref = whatsappLink("Hi Project Soulfulness! Please notify me when your events launch.");

/* While events aren't live: a preview of the planned formats, with no dates, times or booking. */
function PreviewCard({ ev, first }: { ev: EventItem; first: boolean }) {
  return (
    <article id={ev.slug} className="scroll-mt-32 flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-lg target:ring-4 target:ring-forest/40">
      <div className="relative aspect-[16/10]">
        <Image src={ev.image} alt={ev.title} fill preload={first} className="object-cover" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
        <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-magenta shadow">Coming soon</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="self-start rounded-full bg-magenta-soft px-3 py-1 text-xs font-semibold text-magenta">{ev.category}</span>
        <h3 className="mt-3 font-serif font-semibold text-xl text-ink">{ev.title}</h3>
        <p className="font-hand text-xl text-forest">{ev.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{ev.about}</p>
        <p className="mt-auto pt-5 flex items-start gap-2 text-sm text-ink/80">
          <Heart size={16} className="mt-0.5 flex-shrink-0 text-forest" />
          <span><span className="font-semibold text-ink">Perfect for:</span> {ev.goodFor}</span>
        </p>
      </div>
    </article>
  );
}

function ComingSoon() {
  return (
    <>
      <header className="hero-in max-w-2xl">
        <span className="eyebrow">Events · Coming Soon</span>
        <h1 className="mt-3 font-serif font-semibold text-4xl lg:text-6xl text-ink">Something lovely is on the way</h1>
        <p className="mt-5 text-base lg:text-lg leading-relaxed text-muted">
          We&apos;re putting the finishing touches on our first gatherings — laughter-filled evenings, hands-on
          workshops and conversations that matter. Message us on WhatsApp and you&apos;ll be the first to know when
          the calendar opens.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={notifyHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/25 transition hover:-translate-y-0.5 hover:brightness-95">
            <BellRing size={16} /> Notify me
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white">
            Ask a question
          </Link>
        </div>
      </header>

      <section className="mt-16" aria-labelledby="planned-heading">
        <h2 id="planned-heading" className="flex items-center gap-4 font-serif font-semibold text-2xl lg:text-3xl text-ink">
          What we&apos;re planning
          <span className="h-px flex-1 bg-forest/20" aria-hidden="true" />
        </h2>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((ev, i) => <PreviewCard key={ev.slug} ev={ev} first={i === 0} />)}
        </div>
      </section>
    </>
  );
}

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const IST = "+05:30";

function EventCard({ ev, first }: { ev: EventItem; first: boolean }) {
  const d = eventDateParts(ev.date);
  const fullDate = `${d.day.charAt(0)}${d.day.slice(1).toLowerCase()}, ${Number(d.date)} ${MONTH_NAMES[Number(ev.date.slice(5, 7)) - 1]} ${d.year}`;
  const pass = passFor(ev.date);
  const reserve = whatsappLink(pass
    ? `Hi Project Soulfulness! I'd like to book the ${pass.name} package (${formatPrice(pass.price)}) on ${fullDate}.`
    : `Hi Project Soulfulness! I'd like to reserve a spot for ${ev.title} on ${fullDate}.`);

  return (
    <article id={ev.slug} className="scroll-mt-32 grid overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-lg target:ring-4 target:ring-forest/40 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-full">
        <Image src={ev.image} alt={ev.title} fill preload={first} className="object-cover" sizes="(min-width:1024px) 45vw, 100vw" />
        <time dateTime={ev.date} className="absolute left-5 top-5 flex flex-col items-center rounded-2xl bg-paper px-4 py-2 text-center leading-tight shadow-lg">
          <span className="text-xs font-semibold tracking-wider text-muted">{d.day}</span>
          <span className="text-3xl font-bold text-ink">{d.date}</span>
          <span className="text-xs font-semibold tracking-wider text-magenta">{d.month}</span>
        </time>
        {pass && (
          <span className="absolute right-5 top-5 rounded-full bg-forest px-4 py-1.5 text-sm font-bold text-white shadow-lg">
            {formatPrice(pass.price)}/-
          </span>
        )}
      </div>

      <div className="p-7 lg:p-10">
        <span className="rounded-full bg-magenta-soft px-3 py-1 text-xs font-semibold text-magenta">{ev.category}</span>
        <h3 className="mt-4 font-serif font-semibold text-2xl lg:text-3xl text-ink">{ev.title}</h3>
        <p className="mt-1 font-hand text-2xl text-forest">{ev.tagline}</p>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
          <li className="flex items-center gap-2"><CalendarDays size={16} className="text-forest" />{fullDate}</li>
          <li className="flex items-center gap-2"><Clock size={16} className="text-forest" />{eventTimeLabel(ev)}</li>
          <li className="flex items-center gap-2">
            <MapPin size={16} className="flex-shrink-0 text-forest" />
            {ev.venue
              ? <a href={ev.venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-forest underline-offset-2 hover:underline">{ev.venue.name}</a>
              : contact.address}
          </li>
          {pass && (
            <li className="flex items-center gap-2">
              <Ticket size={16} className="flex-shrink-0 text-forest" />
              <span><span className="font-semibold text-ink">{formatPrice(pass.price)}/-</span> · {pass.includes}</span>
            </li>
          )}
        </ul>

        <p className="mt-5 leading-relaxed text-muted">{ev.about}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-ink"><Sparkles size={16} className="text-magenta" /> What to expect</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {ev.highlights.map((h) => <li key={h} className="relative pl-4"><span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />{h}</li>)}
            </ul>
          </div>
          {ev.bring && (
            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold text-ink"><Backpack size={16} className="text-magenta" /> What to bring</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                {ev.bring.map((b) => <li key={b} className="relative pl-4"><span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />{b}</li>)}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-6 flex items-start gap-2 rounded-2xl bg-forest-soft px-4 py-3 text-sm text-ink/80">
          <Heart size={16} className="mt-0.5 flex-shrink-0 text-forest" />
          <span><span className="font-semibold text-ink">Perfect for:</span> {ev.goodFor}</span>
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href={reserve} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-95">
            {pass ? "Book the package" : "Reserve a spot"} <ArrowRight size={16} />
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white">
            Ask a question
          </Link>
        </div>
      </div>
    </article>
  );
}

const revealHref = whatsappLink(`Hi Project Soulfulness! Please tell me as soon as the surprise events for ${surpriseDatesText} are revealed.`);

function Surprise() {
  return (
    <>
      <header className="hero-in max-w-2xl">
        <span className="eyebrow">New Year Weekend · Surprise Events</span>
        <h1 className="mt-3 font-serif font-semibold text-4xl lg:text-6xl text-ink">Start the New Year with a surprise</h1>
        <p className="mt-5 text-base lg:text-lg leading-relaxed text-muted">
          Ring in the New Year with us on <span className="font-semibold text-ink">{surpriseDatesText}</span>. What&apos;s
          happening? That&apos;s the fun part — the events are under wraps and revealing soon. Message us on
          WhatsApp and you&apos;ll be the first to know.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={revealHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/25 transition hover:-translate-y-0.5 hover:brightness-95">
            <BellRing size={16} /> Notify me when revealed
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white">
            Ask a question
          </Link>
        </div>
      </header>

      <section className="mt-14" aria-labelledby="surprise-heading">
        <h2 id="surprise-heading" className="flex items-center gap-4 font-serif font-semibold text-2xl lg:text-3xl text-ink">
          January 2027
          <span className="h-px flex-1 bg-forest/20" aria-hidden="true" />
        </h2>
        <div className="mt-8 grid gap-7 sm:grid-cols-2">
          {surpriseDays.map((day, i) => (
            <div key={day.date}>
              <SurpriseCard {...day} large preload={i === 0} />
              <p className="mt-3 flex items-center gap-2 text-sm text-ink/80">
                <CalendarDays size={16} className="text-forest" /> {surpriseFullDate(day.date)}
                <span className="text-muted">· Timings &amp; venue revealing soon</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function EventsPage() {
  if (eventsSurprise) {
    return (
      <>
        <Navbar />
        <main className="bg-paper pt-40 lg:pt-52 pb-24">
          <div className="max-w-6xl mx-auto px-5 lg:px-10">
            <Surprise />
            <IdeaCta />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!eventsLive) {
    return (
      <>
        <Navbar />
        <main className="bg-paper pt-40 lg:pt-52 pb-24">
          <div className="max-w-6xl mx-auto px-5 lg:px-10">
            <ComingSoon />
            <IdeaCta />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Group by month, keeping the calendar order from content.ts
  const byMonth = new Map<string, EventItem[]>();
  for (const ev of events) {
    const key = ev.date.slice(0, 7);
    byMonth.set(key, [...(byMonth.get(key) ?? []), ev]);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": events.map((ev) => ({
      "@type":               "Event",
      name:                  ev.title,
      description:           ev.about,
      startDate:             ev.start ? `${ev.date}T${ev.start}:00${IST}` : ev.date,
      ...(ev.end && { endDate: `${ev.date}T${ev.end}:00${IST}` }),
      eventStatus:           "https://schema.org/EventScheduled",
      eventAttendanceMode:   "https://schema.org/OfflineEventAttendanceMode",
      image:                 `${siteUrl}${ev.image}`,
      url:                   `${siteUrl}/events#${ev.slug}`,
      location:              ev.venue
        ? { "@type": "Place", name: ev.venue.name, hasMap: ev.venue.mapsUrl }
        : { "@type": "Place", name: "Project Soulfulness", address: contact.address },
      organizer:             { "@type": "Organization", name: "Project Soulfulness", url: siteUrl },
      ...(passFor(ev.date) && {
        offers: { "@type": "Offer", price: passFor(ev.date)!.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${siteUrl}/events#${ev.slug}` },
      }),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main className="bg-paper pt-40 lg:pt-52 pb-24">
        <div className="max-w-6xl mx-auto px-5 lg:px-10">
          <header className="hero-in max-w-2xl">
            <span className="eyebrow">Christmas Celebrations · Upcoming Events</span>
            <h1 className="mt-3 font-serif font-semibold text-4xl lg:text-6xl text-ink">Join, learn, connect</h1>
            <p className="mt-5 text-base lg:text-lg leading-relaxed text-muted">
              Christmas Celebrations — let&apos;s come together for fun, wellness and joy. Saturday 19 December runs
              from 5:30 PM with Frenchies, games, snacks, group singing and laughter — then Zumba and a healthy
              breakfast on Sunday morning. Everyone is welcome — come
              solo, bring a friend, and leave with a few more.
            </p>
          </header>

          {[...byMonth].map(([key, list]) => (
            <section key={key} className="mt-14" aria-labelledby={`m-${key}`}>
              <h2 id={`m-${key}`} className="flex items-center gap-4 font-serif font-semibold text-2xl lg:text-3xl text-ink">
                {MONTH_NAMES[Number(key.slice(5, 7)) - 1]} {key.slice(0, 4)}
                <span className="h-px flex-1 bg-forest/20" aria-hidden="true" />
              </h2>
              <div className="mt-8 space-y-8">
                {list.map((ev) => <EventCard key={ev.slug} ev={ev} first={ev.slug === events[0].slug} />)}
              </div>
            </section>
          ))}

          <IdeaCta />
        </div>
      </main>
      <Footer />
    </>
  );
}

function IdeaCta() {
  return (
    <aside className="mt-20 rounded-3xl bg-ink px-7 py-10 lg:px-12 text-center text-white">
      <h2 className="font-serif font-semibold text-2xl lg:text-3xl">Have an idea for an event?</h2>
      <p className="mt-3 text-white/80 max-w-lg mx-auto">
        We love hosting workshops, talks and circles led by our community. Tell us what you&apos;d like to see — or run.
      </p>
      <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
        Get in touch <ArrowRight size={16} />
      </Link>
    </aside>
  );
}
