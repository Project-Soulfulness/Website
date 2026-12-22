// All page copy and media paths live here so sections stay presentational.

export const navLinks = [
  { label: "Home",        href: "#home" },
  { label: "About",       href: "#about" },
  { label: "Experiences", href: "#experiences" },
  { label: "Events",      href: "/events" },
  { label: "Blogs",       href: "/blog" },
  { label: "Contact",     href: "/contact" },
];

/* Section anchors only exist on the home page, so point them back at "/" from other pages. */
export function navHref(href: string, onHome: boolean) {
  return href.startsWith("#") && !onHome ? `/${href}` : href;
}

/* Public site URL — used for canonical links, the sitemap and social previews. Update if the domain differs. */
export const siteUrl = "https://www.projectsoulfulness.com"; // must match the live domain exactly (the bare domain redirects to www)

/* Photo stack under the hero intro — swap in real photos from the café. */
export const heroGallery = [
  { src: "/images/gallery-music.jpeg",       caption: "Music & good company" },
  { src: "/images/gallery-coffee-rave.jpeg", caption: "Coffee raves" },
  { src: "/images/gallery-comedy.jpeg",      caption: "Laughter-filled evenings" },
  { src: "/images/gallery-bulldog.jpeg",     caption: "Playtime with our pups" },
  { src: "/images/gallery-trek.jpeg",        caption: "Trails & fresh air" },
  { src: "/images/gallery-meals.jpeg",       caption: "Wholesome meals" },
  { src: "/images/gallery-painting.jpeg",    caption: "Paint & sip workshops" },
  { src: "/images/gallery-games.jpeg",       caption: "Games & giggles" },
];

export type IconName =
  | "sprout" | "coffee" | "flower" | "heart" | "users" | "sparkles"
  | "brain" | "lightbulb" | "dog" | "plane"
  | "chat" | "music" | "mic" | "salad" | "talk" | "palette";

export const heroPillars: { icon: IconName; label: string }[] = [
  { icon: "sprout", label: "Community Companionship" },
  { icon: "coffee", label: "Meaningful Conversations" },
  { icon: "flower", label: "Mindfulness & Wellness" },
  { icon: "heart",  label: "A Kinder, Happier You" },
];

export const problemSolutionPromise = [
  {
    icon:  "brain" as IconName,
    title: "The Problem",
    tone:  "blush" as const,
    body:  "Urban young adults are increasingly overwhelmed by work stress, peer pressure, relationship trauma, loneliness, trust issues and difficulty forming genuine companionship. Conventional therapy is often perceived as clinical and carries social stigma.",
  },
  {
    icon:  "lightbulb" as IconName,
    title: "The Solution",
    tone:  "mint" as const,
    body:  "A non-clinical social-wellness space where healing happens gently, socially and without judgement — through hospitality, companionship, mindfulness and community programming.",
  },
  {
    icon:  "heart" as IconName,
    title: "The Promise",
    tone:  "blush" as const,
    body:  "A gentle nature-cure approach — no clinical setting, no stigma. Just community, companionship and curated group trips that quietly rebuild emotional integrity over time.",
  },
];

/* `orbitImage` is the photo used in the hero circle animation; `image` is used on the Experiences cards. */
export const experiences: { id: string; icon: IconName; title: string; desc: string; image: string; orbitImage: string; accent: string }[] = [
  { id: "exp-cafe",       icon: "coffee",  title: "Café & Coffee Raving",   desc: "A warm, unhurried coffee culture to linger and connect.",       image: "/images/gallery-coffee-rave.jpeg",       orbitImage: "/images/orbit-cafe.jpeg", accent: "#E58A3A" },
  { id: "exp-bulldog",    icon: "dog",     title: "French Bulldog Adoption", desc: "Companion pets to ease loneliness and build trust.",            image: "/images/gallery-bulldog.jpeg",    orbitImage: "/images/gallery-bulldog.jpeg", accent: "#00BB65" },
  { id: "exp-travel",     icon: "plane",   title: "Travel Cluster",          desc: "Curated group trips that turn healing into shared experiences.", image: "/images/gallery-trek.jpeg",     orbitImage: "/images/orbit-travel.jpeg", accent: "#2D8BD8" },
  { id: "exp-discussion", icon: "music",   title: "Jamming Sessions",        desc: "Bring a song, pick up a guitar, or just sing along.",           image: "/images/gallery-music.jpeg", orbitImage: "/images/orbit-discussion.jpeg", accent: "#E58A3A" },
  { id: "exp-comedy",     icon: "mic",     title: "Stand-up Comedy",         desc: "Light-hearted evenings to release tension and laugh.",          image: "/images/gallery-comedy.jpeg",     orbitImage: "/images/orbit-comedy.jpeg", accent: "#C32991" },
  { id: "exp-menu",       icon: "salad",   title: "Curated Healthy Menu",    desc: "Food designed to nourish body and mind.",                       image: "/images/exp-meals.jpg",       orbitImage: "/images/orbit-menu.jpeg", accent: "#00BB65" },
  { id: "exp-talks",      icon: "talk",    title: "Inspirational Talks",     desc: "Sessions with accomplished speakers for perspective.",          image: "/images/exp-comedy.jpg",      orbitImage: "/images/exp-talks.jpg", accent: "#2D8BD8" },
  { id: "exp-workshop",   icon: "palette", title: "Weekend Workshops",       desc: "Skill-building and self-discovery formats to grow.",            image: "/images/gallery-painting.jpeg",   orbitImage: "/images/orbit-workshop.jpeg", accent: "#C32991" },
];

export const audiencePoints = [
  "Work stress and peer pressure",
  "Relationship trauma and trust issues",
  "Loneliness and companionship struggles",
];

/* Venue for the December events (shown on each event card on /events). */
export const eventVenue = {
  name:    "White Teak Coffee Roasters, Mysuru",
  mapsUrl: "https://maps.app.goo.gl/sMiPguLHTQFoZUzA6",
};

/* While this is false the home page and /events show a "Coming soon" preview of the kinds of
   events planned (no dates, times or booking). True shows the real calendar below. */
export const eventsLive = true;

/* Surprise mode: the next dates are announced but the events stay hidden ("revealing soon").
   While true, the home page and /events show one mystery card per date below, with a
   "Notify me" WhatsApp button and no booking. To reveal: replace `events` (and `eventPasses`)
   with the new line-up and set this to false. */
export const eventsSurprise = true;

export const surpriseDays: { date: string; label: string; image: string }[] = [
  { date: "2027-01-02", label: "Saturday Surprise", image: "/images/gallery-games.jpeg" },
  { date: "2027-01-03", label: "Sunday Surprise",   image: "/images/gallery-music.jpeg" },
];

export const surpriseDatesText = "Saturday 2 & Sunday 3 January 2027";

/* The event calendar. Keep it in date and time order: the home page shows the first four, /events shows them all.
   `start`/`end` are optional 24h "HH:MM" times; without them the card shows `timeNote`
   (or "Timing to be announced"). `venue` is optional; without it the café address is shown.
   `bring` is optional; leave it out when there's nothing to bring. */
export type EventItem = {
  slug:       string;
  date:       string; // ISO yyyy-mm-dd
  start?:     string;
  end?:       string;
  timeNote?:  string;
  venue?:     { name: string; mapsUrl: string };
  title:      string;
  tagline:    string;
  category:   string;
  image:      string;
  about:      string;
  highlights: string[];
  bring?:     string[];
  goodFor:    string;
};

/* PAST (shown only when eventsSurprise is false) — Christmas Celebrations, Saturday 19 December evening, plus Sunday-morning Zumba and breakfast on 20 December. */
export const events: EventItem[] = [
  {
    slug: "french-bull-time", date: "2026-12-19", start: "17:30", end: "20:30", venue: eventVenue,
    title: "French Bull Time", tagline: "Snuggles, sips and smiles.", category: "Companionship",
    image: "/images/exp-bulldog.jpg",
    about: "Kick off the evening with our French bulldogs. Say hello, settle in with a coffee and let the pups do what they do best.",
    highlights: ["Enjoy the company of our furry friends", "Feel the joy & reduce stress", "Make new memories"],
    goodFor: "Animal lovers, and anyone who could use some unconditional affection",
  },
  {
    slug: "talk-with-strangers", date: "2026-12-19", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Talk with Strangers", tagline: "Real people, real conversations.", category: "Connection",
    image: "/images/event-circle.jpg",
    about: "A gentle, guided way to meet new people. Step out of your comfort zone, swap stories and leave with a few new friends.",
    highlights: ["Step out of your comfort zone and open up", "Build new connections", "Share ideas & stories"],
    goodFor: "Anyone new to the city or wanting deeper conversation",
  },
  {
    slug: "fun-games", date: "2026-12-19", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Fun Games", tagline: "Games & giggles.", category: "Games",
    image: "/images/gallery-games.jpeg",
    about: "Easy, laugh-out-loud group games designed to break the ice. Come solo or bring your friends — you'll be on a team with new people in no time.",
    highlights: ["Solve, play and enjoy", "Test your fun side", "Win together"],
    bring: ["Your competitive side"],
    goodFor: "Anyone who wants to make new friends quickly",
  },
  {
    slug: "snacks-time", date: "2026-12-19", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Snacks Time", tagline: "Share and munch together.", category: "Food",
    image: "/images/exp-meals.jpg",
    about: "Take a breather with healthy snacks from our curated menu and keep the conversations going.",
    highlights: ["Enjoy healthy snacks", "Fuel your body & mind", "Share and munch together"],
    goodFor: "Everyone — come hungry",
  },
  {
    slug: "group-singing", date: "2026-12-19", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Group Singing", tagline: "Sing together, stronger together.", category: "Music",
    image: "/images/gallery-music.jpeg",
    about: "Join a big, joyful sing-along. No experience needed — every voice is welcome.",
    highlights: ["Sing together, stronger together", "Share your voice", "Feel the rhythm"],
    bring: ["Your instrument, if you play one"],
    goodFor: "Music lovers, singers and shower singers alike",
  },
  {
    slug: "laughter-session", date: "2026-12-19", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Laughter Session", tagline: "Laughter for a lighter you.", category: "Wellness",
    image: "/images/event-comedy.jpg",
    about: "A playful session built around one simple idea: laughing together makes everything lighter.",
    highlights: ["Laugh your heart out", "Reduce stress", "Feel happier"],
    goodFor: "Anyone who needs a good laugh",
  },
  {
    slug: "zumba-and-healthy-breakfast", date: "2026-12-20", start: "06:30", end: "09:00", venue: eventVenue,
    title: "Zumba Class & Healthy Breakfast", tagline: "Dance, sweat and fuel yourself.", category: "Fitness",
    image: "/images/event-zumba.jpg",
    about: "Start your Sunday with a high-energy Zumba class for all levels — no dance experience needed — followed by a healthy breakfast together.",
    highlights: ["Fun, upbeat Zumba for all levels", "Move, sweat and feel good", "Healthy breakfast after the class"],
    bring: ["Comfortable clothes and sports shoes", "A water bottle"],
    goodFor: "Anyone wanting a fun, energising start to the day",
  },
];

/* Ticket packages, one per day: a pass covers every event on its date. Prices in rupees.
   Shown on each event card on /events only — not on the home page. */
export const eventPasses: { date: string; name: string; price: number; includes: string }[] = [
  { date: "2026-12-19", name: "Christmas Saturday Evening", price: 999, includes: "All six Saturday events in one package" },
  { date: "2026-12-20", name: "Sunday Zumba & Breakfast", price: 699, includes: "Zumba class and healthy breakfast included" },
];

export function passFor(date: string) {
  return eventPasses.find((p) => p.date === date);
}

export function formatPrice(rupees: number) {
  return `₹${rupees.toLocaleString("en-IN")}`;
}

/* "7:00 PM – 9:00 PM", or the event's time note when no exact times are set. */
export function eventTimeLabel(ev: EventItem) {
  return ev.start ? `${formatEventTime(ev.start)}${ev.end ? ` – ${formatEventTime(ev.end)}` : ""}` : ev.timeNote ?? "Timing to be announced";
}

const DAYS   = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/* Date parts for the calendar badges, computed without time zones so server and browser always agree. */
export function eventDateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { day: DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()], date: String(d).padStart(2, "0"), month: MONTHS[m - 1], year: y };
}

export function formatEventTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/* SAMPLE testimonials — written to show the tone, not real people. Replace with genuine quotes
   (and photos, with permission) from real members before launch.
   `avatar` is optional: without one, the card shows the person's initial in a brand-coloured circle. */
export const testimonials: { quote: string; name: string; age: number; role: string; avatar?: string }[] = [
  { quote: "Moved to Hyderabad for work and didn't know a soul. One filter coffee here turned into a Saturday jamming group I now never miss.", name: "Ananya", age: 25, role: "Product designer, Madhapur" },
  { quote: "After a 10-hour sprint, this is where I switch off. Nobody asks about deadlines — just good chai, good music and good people.",       name: "Karthik", age: 27, role: "Software engineer, Gachibowli" },
  { quote: "I came for the French bulldogs, honestly. I stayed for the people. It feels like a second home, not a café.",                     name: "Sneha", age: 23, role: "Postgrad student, Kondapur" },
  { quote: "The comedy nights are the best stress-buster in the city. I've laughed more here in a month than all of last year.",               name: "Rahul", age: 29, role: "Chartered accountant, Hitech City" },
  { quote: "I'm an introvert, so I was nervous. Everyone was so kind — no pressure to talk, but I always leave having made a new friend.",     name: "Priya", age: 26, role: "Content writer, Jubilee Hills" },
  { quote: "The trek with the group was the reset I didn't know I needed. Strangers on the way up, friends by the time we came down.",         name: "Arjun", age: 28, role: "Data analyst, Kukatpally" },
];

/* Contact details. `addressShort` is for tight spots like the footer row; both link to `mapsUrl`. */
const fullAddress = "Western Dallas Center, Dallas Centre Rd, Silpa Gram Craft Village, Madhapur, Hyderabad, Telangana 500032";

export const contact = {
  email:        "contact@projectsoulfulness.com",
  phone:        "+91 80507 66965",
  whatsapp:     "918050766965", // country code + number, digits only — enquiries from the site go here
  address:      fullAddress,
  addressShort: "Madhapur, Hyderabad",
  instagram:    "https://www.instagram.com/projectsoulfulnesss/",
  instagramHandle: "Projectsoulfulness", // label shown in the footer
  mapsUrl:      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
};

/* Opens a WhatsApp chat with us, with the message already typed for the visitor to send. */
export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
