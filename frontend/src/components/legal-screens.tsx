import { Link } from "@tanstack/react-router";
import { Clock, DoorOpen, MapPin, Phone, Scale } from "lucide-react";
import { StarRating } from "@/components/activity-screens";
import { Screen } from "@/components/shell";
import { findLegalPage, type LegalListing } from "@/lib/legal-resources";

function LegalCard({ item }: { item: LegalListing }) {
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
        <span className="ml-auto text-xs font-semibold text-teal">{item.cost}</span>
      </div>
      <p className="mt-2">{item.about}</p>
      <ul className="mt-2 flex flex-wrap gap-1" aria-label="Helps with">
        {item.helpsWith.map((tag) => (
          <li key={tag} className="rounded-full border border-line bg-white/60 px-2 py-0.5 text-xs font-semibold text-teal">{tag}</li>
        ))}
      </ul>
      <p className="mt-2 flex items-center gap-1.5">
        <Clock size={15} className="shrink-0 text-teal" />
        <span>{item.hours}</span>
      </p>
      <p className="mt-1 flex items-center gap-1.5">
        <MapPin size={15} className="shrink-0 text-teal" />
        <span>{item.office}</span>
      </p>
      <p className="mt-1 flex items-center gap-1.5">
        <DoorOpen size={15} className="shrink-0 text-teal" />
        <span>{item.start}</span>
      </p>
      <p className="mt-1 flex items-center gap-1.5">
        <Phone size={15} className="shrink-0 text-teal" />
        <span className="font-semibold">{item.phone}</span>
      </p>
    </article>
  );
}

export function LegalDetailScreen({ slug }: { slug: string }) {
  const page = findLegalPage(slug);
  if (!page) {
    return (
      <Screen>
        <div className="px-5 pt-6">
          <Link to="/services/$slug" params={{ slug: "legal" }} className="text-sm font-semibold text-teal">‹ Free Legal Assistance</Link>
          <p className="mt-6 text-ink">This legal resource page is coming soon.</p>
        </div>
      </Screen>
    );
  }
  return (
    <Screen>
      <div className="px-4 pt-6 pb-8">
        <Scale className="mx-auto text-teal" size={28} />
        <h1 className="mt-1 text-center font-display text-4xl leading-tight text-ink">{page.title}</h1>
        <p className="mt-2 text-center text-sm text-ink">{page.intro}</p>
        <p className="mt-2 text-center text-xs text-muted">
          Demo listings: fictional organizations, addresses, hours, ratings and 555 phone numbers. Not legal advice.
        </p>
        {page.listings.map((item) => <LegalCard key={item.name} item={item} />)}
      </div>
    </Screen>
  );
}
