// All page copy and media paths live here so sections stay presentational.

export const navLinks = [
  { label: "Home",        href: "#home" },
  { label: "About",       href: "#about" },
  { label: "Experiences", href: "#experiences" },
  { label: "Events",      href: "/events" },
  { label: "Gallery",     href: "/gallery" },
  { label: "Blogs",       href: "/blog" },
  { label: "Contact",     href: "/contact" },
];

/* Section anchors only exist on the home page, so point them back at "/" from other pages. */
export function navHref(href: string, onHome: boolean) {
  return href.startsWith("#") && !onHome ? `/${href}` : href;
}

/* Public site URL — used for canonical links, the sitemap and social previews. Update if the domain differs. */
export const siteUrl = "https://www.projectsoulfulness.com"; // must match the live domain exactly (the bare domain redirects to www)

/* Photo stack under the hero intro: real moments from past events. After the last photo the stack
   shows a "More photos" card that opens /gallery. `position` picks which part of a tall photo to keep. */
export const heroGallery: { src: string; caption: string; position?: string }[] = [
  { src: "/gallery/christmas-2026/group-photo-thumb.jpg",   caption: "Good people, together" },
  { src: "/gallery/christmas-2026/puppy-cuddles-thumb.jpg", caption: "Puppy cuddles", position: "50% 92%" },
  { src: "/gallery/christmas-2026/live-music-thumb.jpg",    caption: "Live music nights", position: "50% 90%" },
  { src: "/gallery/christmas-2026/selfie-thumb.jpg",        caption: "New friends, big smiles" },
  { src: "/gallery/christmas-2026/singing-along-thumb.jpg", caption: "Songs under the lights", position: "50% 85%" },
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

/* Venue for the weekend events (shown on each event card on /events). */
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
export const eventsSurprise = false;

export const surpriseDays: { date: string; label: string; image: string }[] = [
  { date: "2027-01-02", label: "Saturday Surprise", image: "/images/gallery-games.jpeg" },
  { date: "2027-01-03", label: "Sunday Surprise",   image: "/images/gallery-music.jpeg" },
];

export const surpriseDatesText = "Saturday 2 & Sunday 3 January 2027";

/* The event calendar. Keep it in date and time order: the home page shows the first four, /events shows them all.
   `start`/`end` are optional 24h "HH:MM" times; without them the card shows `timeNote`
   (or "Timing to be announced"). `venue` is optional; without it the card shows "Venue to be announced".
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
  imagePosition?: string; // which part of the photo to keep when cropped, e.g. "50% 10%" (default: centre)
  about:      string;
  highlights: string[];
  bring?:     string[];
  goodFor:    string;
};

/* New Year weekend: Saturday 2 and Sunday 3 January 2027. Same timings, venue and prices as the December weekend. */
export const events: EventItem[] = [
  {
    slug: "kindness-tree", date: "2027-01-02", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Kindness Tree", tagline: "Share a little kindness.", category: "Community",
    image: "/images/event-kindness-tree.jpg", imagePosition: "50% 88%",
    about: "Share a little kindness and spread positivity. Add your kind words to our Kindness Tree and help it grow through the evening.",
    highlights: ["Share a little kindness", "Spread positivity", "Read what others have shared"],
    goodFor: "Everyone, especially if you believe small gestures matter",
  },
  {
    slug: "bucket-list-wall", date: "2027-01-02", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Bucket List Wall", tagline: "Dream it. Write it. Share it.", category: "Connection",
    image: "/images/event-bucket-list.jpg",
    about: "Share your dreams, wishes and the things you want to experience. You might just meet someone with the same one on their list.",
    highlights: ["Share your dreams and wishes", "Add the things you want to experience", "Find people who dream like you"],
    goodFor: "Dreamers, planners and anyone starting the year fresh",
  },
  {
    slug: "cake-cutting", date: "2027-01-02", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Cake Cutting", tagline: "Celebrate special moments together.", category: "Celebration",
    image: "/images/event-cake-cutting.jpg", imagePosition: "50% 58%",
    about: "A new year deserves cake. Gather round and celebrate special moments together.",
    highlights: ["Celebrate special moments together", "Welcome the New Year", "Make new memories"],
    goodFor: "Everyone who loves a celebration",
  },
  {
    slug: "fun-games", date: "2027-01-02", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Fun Games", tagline: "Laughter and friendly challenges.", category: "Games",
    image: "/images/gallery-games.jpeg",
    about: "Enjoy laughter, excitement and friendly challenges. Come solo or bring your friends.",
    highlights: ["Laughter and excitement", "Friendly challenges", "An easy way to meet people"],
    bring: ["Your competitive side"],
    goodFor: "Anyone who wants to make new friends quickly",
  },
  {
    slug: "stand-up-comedy", date: "2027-01-02", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Stand-up Comedy", tagline: "Get ready for some laughs!", category: "Comedy",
    image: "/images/gallery-comedy.jpeg",
    about: "Sit back, relax and get ready for some laughs with a stand-up comedy session.",
    highlights: ["Live stand-up comedy", "Laugh your heart out", "Let go of the stress"],
    goodFor: "Anyone who needs a good laugh",
  },
  {
    slug: "jamming-session", date: "2027-01-02", start: "17:30", end: "20:30", venue: eventVenue,
    title: "Jamming Session", tagline: "Music, singing and good vibes.", category: "Music",
    image: "/images/orbit-discussion.jpeg",
    about: "Enjoy music, singing and good vibes together. Play along, sing along or just listen.",
    highlights: ["Music and singing", "Good vibes together", "Every voice is welcome"],
    bring: ["Your instrument, if you play one"],
    goodFor: "Music lovers, singers and shower singers alike",
  },
  {
    slug: "bike-riding", date: "2027-01-03", start: "06:30", end: "09:00", venue: eventVenue,
    title: "Bike Riding", tagline: "Ride into the New Year together.", category: "Outdoors",
    image: "/images/event-bike-riding.jpg", imagePosition: "50% 79%",
    about: "Spend your Sunday out on a group bike ride, with fresh air and good company.",
    highlights: ["Ride together as a group", "Fresh air and open roads", "Good company along the way"],
    goodFor: "Anyone who loves being outdoors on two wheels",
  },
];

/* Ticket packages, one per day: a pass covers every event on its date. Prices in rupees.
   Shown on each event card on /events only — not on the home page. */
export const eventPasses: { date: string; name: string; price: number; includes: string }[] = [
  { date: "2027-01-02", name: "New Year Saturday Evening", price: 999, includes: "All six Saturday events in one package" },
  { date: "2027-01-03", name: "Sunday Bike Riding", price: 699, includes: "Sunday morning group bike ride" },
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
