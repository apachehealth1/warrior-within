import { CalendarDays, Clock, Footprints, MapPin, Star, StarHalf } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Screen } from "@/components/shell";
import { findActivityPage, type ActivityListing } from "@/lib/sober-activities";

/** 3 to 5 stars in half steps, in the app's teal; screen readers hear "4.5 out of 5 stars". */
export function StarRating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-teal" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => {
        if (value >= n) return <Star key={n} size={15} fill="currentColor" strokeWidth={1.5} />;
        if (value >= n - 0.5)
          return (
            <span key={n} className="relative inline-flex">
              <Star size={15} strokeWidth={1.5} className="opacity-35" />
              <StarHalf size={15} fill="currentColor" strokeWidth={1.5} className="absolute inset-0" />
            </span>
          );
        return <Star key={n} size={15} strokeWidth={1.5} className="opacity-35" />;
      })}
    </span>
  );
}

function ListingCard({ item }: { item: ActivityListing }) {
  return (
    <article className="card mt-3 px-4 py-3 text-sm text-ink" data-listing>
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-bold leading-tight">{item.name}</h2>
        <span className="shrink-0 rounded-full bg-line px-2 py-0.5 text-xs font-semibold text-teal">{item.city}</span>
      </div>
      <div className="mt-1 flex items-center gap-2">
        <StarRating value={item.rating} />
        <span className="text-xs font-semibold">{item.rating.toFixed(1)}</span>
        <span className="text-xs text-muted">({item.reviews} reviews)</span>
      </div>
      <p className="mt-2 flex items-center gap-1.5">
        <CalendarDays size={15} className="shrink-0 text-teal" />
        <span><span className="font-semibold">{item.day}</span>, starts {item.start}</span>
      </p>
      <p className="mt-1 flex items-center gap-1.5">
        <MapPin size={15} className="shrink-0 text-teal" />
        <span>{item.meet}</span>
      </p>
      <p className="mt-1 flex items-center gap-1.5">
        <Footprints size={15} className="shrink-0 text-teal" />
        <span>{item.distance} · {item.level} · <span className="font-semibold text-teal">{item.cost}</span></span>
      </p>
      <p className="mt-2 text-muted">{item.about}</p>
    </article>
  );
}

export function ActivityDetailScreen({ slug }: { slug: string }) {
  const page = findActivityPage(slug);
  if (!page) {
    return (
      <Screen>
        <div className="px-5 pt-6">
          <Link to="/services/$slug" params={{ slug: "activities" }} className="text-sm font-semibold text-teal">‹ Sober Activities</Link>
          <p className="mt-6 text-ink">This activity page is coming soon.</p>
        </div>
      </Screen>
    );
  }
  return (
    <Screen>
      <div className="px-4 pt-6 pb-8">
        <h1 className="text-center font-display text-4xl leading-tight text-ink">{page.title}</h1>
        <p className="mt-2 text-center text-sm text-ink">{page.intro}</p>
        <p className="mt-2 flex items-center justify-center gap-1 text-center text-xs text-muted">
          <Clock size={13} /> Demo listings: fictional names, places, times and ratings.
        </p>
        {page.listings.map((item) => <ListingCard key={item.name} item={item} />)}
      </div>
    </Screen>
  );
}
