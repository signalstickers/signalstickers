import { type SuggestedEventDefinition, EventDate, SuggestedEvent, SUGGESTED_EVENTS } from 'etc/events';


/**
 * Convert a recurring `EventDate` into a comparable ordinal
 * (`month * 100 + day`), so windows can be compared with integer arithmetic
 * only.
 *
 * This avoids `new Date('2026-12-25')`, which parses as UTC midnight and
 * shifts a day backwards in negative-offset timezones.
 */
export function toOrdinal(eventDate: EventDate): number {
  return eventDate.month * 100 + eventDate.day;
}


/**
 * Whether `event` is active on the given date.
 *
 * `start` is inclusive and `end` is exclusive. When `end` precedes `start`,
 * the window wraps across the year boundary (e.g. Dec 26 → Jan 5).
 */
export function isEventActive(event: SuggestedEvent, now: Date = new Date()): boolean {
  // getMonth()/getDate() always yield the visitor's local browser date.
  const monthDay = toOrdinal({ month: now.getMonth() + 1, day: now.getDate() });
  const start = toOrdinal(event.start);
  const end = toOrdinal(event.end);

  return start <= end
    ? monthDay >= start && monthDay < end
    : monthDay >= start || monthDay < end;
}


/**
 * Returns the events of `SUGGESTED_EVENTS` which are currently active,
 * preserving definition order. Overlapping events are all returned.
 *
 * Returns the literal-typed entries rather than `SuggestedEvent` so each
 * event's `id` stays a union of literals all the way to the call site — that
 * is what makes the `EVENT_CLASSES` lookup in `SearchInput.tsx` total.
 */
export function getActiveEvents(now: Date = new Date()): ReadonlyArray<SuggestedEventDefinition> {
  return SUGGESTED_EVENTS.filter(event => isEventActive(event, now));
}


/**
 * Pick a random emoji from the list.
 *
 * The list must not be empty — see the `emojis` contract on `SuggestedEvent`.
 */
export function pickEmoji(emojis: ReadonlyArray<string>): string {
  return emojis[Math.floor(Math.random() * emojis.length)];
}


/**
 * Pick a random emoji from the list which differs from `current`, so the tag
 * visibly changes on every rotation.
 *
 * Falls back to `current` when no alternative exists — a single-emoji list has
 * nothing to switch to, and returning `undefined` there would blank the tag.
 */
export function pickDifferentEmoji(emojis: ReadonlyArray<string>, current: string): string {
  const candidates = emojis.filter(emoji => emoji !== current);

  return candidates.length > 0
    ? candidates[Math.floor(Math.random() * candidates.length)]
    : current;
}


/**
 * Build the emoji map rendered on the event tags, keyed by event id.
 *
 * Events keep their *first* emoji when the visitor prefers reduced motion —
 * the tags then stay static instead of rotating — and pick a random one
 * otherwise.
 */
export function getEventEmojis(
  events: ReadonlyArray<SuggestedEvent>,
  reducedMotion: boolean
): Record<string, string> {
  return Object.fromEntries(events.map(event => [
    event.id,
    reducedMotion ? event.emojis[0] : pickEmoji(event.emojis)
  ] as const));
}