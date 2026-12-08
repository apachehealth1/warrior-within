/**
 * Detail pages for the Sober Activities screen.
 * ALL LISTINGS ARE FICTIONAL demonstration data: invented names, places, days, times and ratings.
 * To add a page for another activity, add an entry here with its own `slug`, then give that
 * activity the same slug in ActivitiesScreen (components/designed-screens.tsx).
 */

export type ActivityListing = {
  name: string;
  city: string;
  /** Short, invented meeting spot. */
  meet: string;
  day: string;
  start: string;
  distance: string;
  level: "Easy" | "Moderate" | "Challenging";
  cost: string;
  /** 3 to 5, in half-star steps. */
  rating: number;
  reviews: number;
  about: string;
};

export type ActivityPage = {
  slug: string;
  title: string;
  intro: string;
  listings: ActivityListing[];
};

export const activityPages: ActivityPage[] = [
  {
    slug: "morning-hike",
    title: "Morning Hikes & Nature Walks",
    intro: "Sober-friendly group hikes and walks around the Valley and Prescott. Go at your own pace, nobody gets left behind.",
    listings: [
      {
        name: "Sunrise Ridge Recovery Walk",
        city: "Phoenix",
        meet: "Cactus Wren Trailhead, north lot",
        day: "Saturdays",
        start: "6:00 AM",
        distance: "2.5 mi loop",
        level: "Easy",
        cost: "Free",
        rating: 5,
        reviews: 128,
        about: "A gentle loop with a sunrise check-in circle at the halfway bench. Great for first-timers.",
      },
      {
        name: "Butte Lake Serenity Stroll",
        city: "Tempe",
        meet: "Lakeview Park pavilion",
        day: "Sundays",
        start: "7:30 AM",
        distance: "1.8 mi, paved",
        level: "Easy",
        cost: "Free",
        rating: 4.5,
        reviews: 86,
        about: "Flat, shaded lakeside path. Stroller- and wheelchair-friendly, with coffee afterward for anyone who wants it.",
      },
      {
        name: "Copper Canyon Warrior Trek",
        city: "Scottsdale",
        meet: "Copper Canyon Preserve gate",
        day: "Tuesdays & Thursdays",
        start: "5:45 AM",
        distance: "4.2 mi out-and-back",
        level: "Challenging",
        cost: "Free",
        rating: 4,
        reviews: 64,
        about: "Steady climb to a lookout over the valley. Bring 2 liters of water; the group regroups at every turn.",
      },
      {
        name: "Red Rock Wash Morning Walk",
        city: "Mesa",
        meet: "Saguaro Flats Park, east entrance",
        day: "Wednesdays",
        start: "6:30 AM",
        distance: "3.0 mi loop",
        level: "Moderate",
        cost: "Free",
        rating: 3.5,
        reviews: 41,
        about: "Sandy wash trail with a few rocky stretches. Short sharing circle at the end; listening only is always okay.",
      },
      {
        name: "Granite Pines Lakeside Hike",
        city: "Prescott",
        meet: "Pine Hollow Lake day-use lot",
        day: "Saturdays",
        start: "8:00 AM",
        distance: "3.6 mi loop",
        level: "Moderate",
        cost: "$5 parking",
        rating: 3,
        reviews: 23,
        about: "Cooler pine-country trail around the lake. Carpool leaves Phoenix at 6:15 AM; ask the group host.",
      },
    ],
  },
];

export function findActivityPage(slug: string): ActivityPage | undefined {
  return activityPages.find((page) => page.slug === slug);
}
