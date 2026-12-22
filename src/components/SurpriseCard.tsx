import Image from "next/image";
import { Gift, Sparkles } from "lucide-react";
import { eventDateParts } from "@/lib/content";

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAY_NAMES: Record<string, string> = { SUN: "Sunday", MON: "Monday", TUE: "Tuesday", WED: "Wednesday", THU: "Thursday", FRI: "Friday", SAT: "Saturday" };

export function surpriseFullDate(iso: string) {
  const d = eventDateParts(iso);
  return `${DAY_NAMES[d.day]}, ${Number(d.date)} ${MONTH_NAMES[Number(iso.slice(5, 7)) - 1]} ${d.year}`;
}

/* A mystery card for a date whose events haven't been revealed yet: blurred photo, gift and "?"s. */
export default function SurpriseCard({ date, label, image, large = false, preload = false }: {
  date: string; label: string; image: string; large?: boolean; preload?: boolean;
}) {
  const d = eventDateParts(date);
  return (
    <article className="relative overflow-hidden rounded-3xl border border-black/5 shadow-lg">
      <div className={`relative ${large ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[16/11]"}`}>
        <Image src={image} alt="" fill preload={preload} aria-hidden="true" className="scale-125 object-cover blur-xl" sizes="(min-width:640px) 50vw, 100vw" />
        <div className="absolute inset-0 bg-gradient-to-br from-forest/80 via-ink/70 to-magenta/80" aria-hidden="true" />

        {/* floating question marks */}
        <span aria-hidden="true" className="absolute right-[12%] top-[14%] font-serif text-5xl font-bold text-white/20 animate-pulse">?</span>
        <span aria-hidden="true" className="absolute left-[16%] bottom-[18%] font-serif text-4xl font-bold text-white/15 animate-pulse [animation-delay:700ms]">?</span>
        <span aria-hidden="true" className="absolute right-[28%] bottom-[10%] font-serif text-3xl font-bold text-white/15 animate-pulse [animation-delay:1400ms]">?</span>

        <time dateTime={date} className="absolute left-5 top-5 flex flex-col items-center rounded-2xl bg-paper px-4 py-2 text-center leading-tight shadow-lg">
          <span className="text-xs font-semibold tracking-wider text-muted">{d.day}</span>
          <span className="text-3xl font-bold text-ink">{d.date}</span>
          <span className="text-xs font-semibold tracking-wider text-magenta">{d.month}</span>
        </time>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur-sm animate-bounce [animation-duration:2.4s]">
            <Gift size={30} />
          </span>
          <h3 className={`mt-4 font-serif font-semibold ${large ? "text-2xl lg:text-3xl" : "text-xl"}`}>{label}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
            <Sparkles size={14} /> Revealing soon
          </p>
        </div>
      </div>
    </article>
  );
}
