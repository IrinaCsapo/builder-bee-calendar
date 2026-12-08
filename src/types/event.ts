// Single source of truth for the event data model.
// The allowed-value lists are used by the type, the build-time validator,
// and (later) the filter dropdowns, so they can never drift apart.

export const EVENT_TYPES = ['Hackathon', 'Buildathon', 'Meetup', 'Conference', 'Workshop', 'Bootcamp', 'Pitch night'] as const;
export const FORMATS = ['In person', 'Online', 'Hybrid'] as const;
// "Global" is for online events that aren't tied to one region.
export const REGIONS = ['Europe', 'North America', 'LatAm', 'Africa', 'Asia', 'Oceania', 'Global'] as const;
export const THEMES = ['AI', 'Fintech', 'Health', 'Climate', 'Web3', 'Design', 'No-code', 'Hardware', 'Social impact', 'Marketing', 'Gaming', 'Arts'] as const;
export const LEVELS = ['Beginner friendly', 'All levels', 'Advanced'] as const;
export const COSTS = ['Free', 'Paid'] as const;
// Extras participants get, only when the organiser's page says so. "Prizes" is also implied by `prize`.
export const PERKS = ['Free credits', 'Mentoring', 'Prizes', 'Food & drinks', 'Childcare', 'Travel support', 'Job opportunities'] as const;

export type EventType = (typeof EVENT_TYPES)[number];
export type Format = (typeof FORMATS)[number];
export type Region = (typeof REGIONS)[number];
export type Theme = (typeof THEMES)[number];
export type Level = (typeof LEVELS)[number];
export type Cost = (typeof COSTS)[number];
export type Perk = (typeof PERKS)[number];

export interface CalendarEvent {
  id: string;              // slug, e.g. "femmehacks-2027"
  title: string;
  organiser: string;
  event_type: EventType;
  format: Format;
  start_date: string;      // ISO date, YYYY-MM-DD
  end_date: string;        // ISO date, YYYY-MM-DD
  timezone: string;        // IANA, e.g. "Europe/London"
  city: string;            // empty string for online events
  country: string;         // empty string for online events with no home country
  region: Region;
  venue?: string;
  lat?: number;
  lng?: number;
  themes: Theme[];
  audience: string;        // shown exactly as the organiser writes it
  level: Level;
  cost: Cost;
  price?: string;          // paid events only: the ticket price as the organiser states it, short, e.g. "$59", "$39–$79", "From ₹3,540"
  registration_url: string;
  deadline?: string;       // ISO date
  prize?: string;          // short, as the organiser states it, e.g. "$10,000 in prizes"
  perks?: Perk[];          // extras for participants, as stated on the event page
  perks_detail?: string;   // the organiser's own words about them, short, e.g. "1 month of Lovable Pro, pizza"
  image_url?: string;
  source: string;          // where we found it, or "placeholder"
}

/** What an event costs, for display: "Free", the price (e.g. "$59"), or "Paid" when the price isn't known */
export function costLabel(e: Pick<CalendarEvent, 'cost' | 'price'>): string {
  return e.cost === 'Free' ? 'Free' : e.price || 'Paid';
}

/** An event's perks, with "Prizes" added when it states a prize */
export function perksOf(e: Pick<CalendarEvent, 'perks' | 'prize'>): Perk[] {
  const list = [...(e.perks ?? [])];
  if (e.prize && !list.includes('Prizes')) list.push('Prizes');
  return PERKS.filter((p) => list.includes(p));   // always in the same order
}
