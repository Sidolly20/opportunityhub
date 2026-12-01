import type { Opportunity } from "./types";

export interface Collection {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  match: (o: Opportunity) => boolean;
}

/** A collection is only shown to Google and linked once it has this many open listings. */
export const MIN_FOR_COLLECTION = 5;

const text = (o: Opportunity) => `${o.title} ${o.summary} ${o.location} ${o.eligibility.join(" ")} ${o.keyTakeaways.join(" ")}`;

export const COLLECTIONS: Collection[] = [
  {
    slug: "scholarships-for-nigerians",
    title: "Scholarships for Nigerians: Open Now",
    h1: "Scholarships for Nigerians",
    description: "Open scholarships that mention Nigeria or African applicants, with deadlines and source links.",
    intro: "These open scholarships mention Nigeria or Africa in their details. Eligibility differs from one award to the next, so read the official rules before you apply.",
    match: (o) => o.category === "Scholarships" && /nigeria|africa/i.test(text(o)),
  },
  {
    slug: "fully-funded",
    title: "Fully Funded Opportunities for Africans",
    h1: "Fully funded opportunities",
    description: "Open scholarships, fellowships and programmes described as fully funded, with deadlines and source links.",
    intro: "These listings are described as fully funded. That phrase means different things, so confirm on the official page what is paid for and what you must cover.",
    match: (o) => o.category !== "Remote Jobs" && /fully[ -]funded/i.test(text(o)),
  },
  {
    slug: "remote-jobs-open-to-nigeria",
    title: "Remote Jobs Open to Nigerians",
    h1: "Remote jobs open to Nigeria",
    description: "Remote jobs whose listed location includes Nigeria, Africa or anywhere in the world.",
    intro: "Each job here lists Nigeria, Africa or anywhere as a location. Employers can add time zone or other rules, so check the listing before you apply.",
    match: (o) => o.category === "Remote Jobs" && /nigeria|\bafrica\b|anywhere|worldwide|global/i.test(o.location),
  },
];

/** Collections that currently have enough listings to be worth showing. */
export const readyCollections = (items: Opportunity[]) =>
  COLLECTIONS.filter((c) => items.filter(c.match).length >= MIN_FOR_COLLECTION);
