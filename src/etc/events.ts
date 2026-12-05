/**
 * A recurring calendar date (month 1–12, day 1–31) which happens every year.
 *
 * Deliberately not a `Date` or an ISO string: `new Date('2026-12-25')` parses
 * as UTC midnight and can shift a day backwards in negative-offset
 * timezones. See `lib/events.ts` for the comparison logic.
 */
export interface EventDate {
  month: number;
  day: number;
}


/**
 * A seasonal event which may display a suggested tag in the search input.
 */
export interface SuggestedEvent {
  /**
   * Stable identifier. Used as a React key and as the key into the per-event
   * CSS class map (`EVENT_CLASSES` in `SearchInput.css.ts`).
   */
  id: string;

  /**
   * Label displayed on the tag button.
   */
  name: string;

  /**
   * Emojis cycled inside the tag.
   *
   * Must hold at least two entries: the rotation picks an emoji differing from
   * the one currently shown, and a single-entry list would have nothing to
   * switch to. The *first* entry is also the one kept when the visitor prefers
   * reduced motion, so it should be the most representative of the event.
   */
  emojis: ReadonlyArray<string>;

  /**
   * Apparition date — inclusive.
   */
  start: EventDate;

  /**
   * Disparition date — exclusive: the tag hides *on* this date. May precede
   * `start`, in which case the window wraps across the year boundary (e.g.
   * Dec 26 → Jan 5).
   */
  end: EventDate;

  /**
   * Text inserted into the search bar when the tag is clicked.
   */
  query: string;
}


/**
 * Seasonal events which may display a suggested tag, in display order.
 *
 * `as const` pins every `id` to a literal type so {@link SuggestedEventId} can
 * be derived from it; `satisfies` checks the shape against `SuggestedEvent`
 * without widening those literals away.
 */
export const SUGGESTED_EVENTS = [
  {
    id: 'halloween',
    name: 'Halloween',
    emojis: ['🎃', '👻', '🦇', '🕷️', '🕸️', '💀'],
    start: { month: 10, day: 15 },
    end: { month: 11, day: 2 },
    query: 'halloween'
  },
  {
    id: 'christmas',
    name: 'Christmas',
    emojis: ['🎄', '🎅', '🎁', '🤶', '⛄', '❄️'],
    start: { month: 12, day: 1 },
    end: { month: 12, day: 27 },
    query: 'christmas'
  },
  {
    id: 'newyear',
    name: 'New Year',
    emojis: ['🎆', '🎇', '🥂', '🍾', '🎉', '🕛'],
    start: { month: 12, day: 27 },
    end: { month: 1, day: 10 },
    query: 'new year'
  }
] as const satisfies ReadonlyArray<SuggestedEvent>;


/**
 * A single entry of `SUGGESTED_EVENTS`, with every field — `id` in particular
 * — pinned to its literal type.
 *
 * This is the type functions returning entries of the table should use, so the
 * literal ids survive all the way to the call site.
 */
export type SuggestedEventDefinition = typeof SUGGESTED_EVENTS[number];


/**
 * Identifier of a {@link SuggestedEvent}, derived from `SUGGESTED_EVENTS`.
 *
 * Used to type the per-event CSS class map in `SearchInput.css.ts`, so adding
 * an event without styling it is a compile error rather than a silent
 * fallback.
 */
export type SuggestedEventId = SuggestedEventDefinition['id'];