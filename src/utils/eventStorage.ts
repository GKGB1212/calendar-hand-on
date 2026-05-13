import type { Event } from "../types/calendar";

const EVENT_KEY = "calendar:event";
export function getEventsData(): Event[] {
  try {
    const rawData = localStorage.getItem(EVENT_KEY);
    if (!rawData) return [];
    const parse = JSON.parse(rawData);
    return parse;
  } catch {
    return [];
  }
}

export function saveEvents(data: Event[]) {
  localStorage.setItem(EVENT_KEY, JSON.stringify(data));
}
