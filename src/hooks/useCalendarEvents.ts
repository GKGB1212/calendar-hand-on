import { useEffect, useState } from "react";
import type { Event } from "../types/calendar";
import { getEventsData, saveEvents } from "../utils/eventStorage";

export function useCalendarEvents() {
  const [events, setEvents] = useState<Event[]>(() => getEventsData());
  useEffect(() => {
    saveEvents(events);
  }, [events]);
  const addEvent = (event: Event) => {
    setEvents((prev) => [...prev, event]);
  };
  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((event) => event.id != id));
  };
  return { events, addEvent, deleteEvent };
}
