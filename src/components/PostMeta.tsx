import { Clock } from "lucide-react";

/* Publish dates are deliberately not shown, so posts read as evergreen. Dates stay in blogs.ts for ordering and the sitemap. */
export default function PostMeta({ category, readTime }: { category: string; date?: string; readTime: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
      <span className="rounded-full bg-magenta-soft px-3 py-1 font-semibold text-magenta">{category}</span>
      <span className="inline-flex items-center gap-1"><Clock size={13} /> {readTime}</span>
    </div>
  );
}
