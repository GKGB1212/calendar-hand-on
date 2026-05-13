import { useState } from "react";
import { AddEventModal } from "../components/AddEventModal";
import { CalendarGrid } from "../components/CalendarGrid";
import { useCalendarEvents } from "../hooks/useCalendarEvents";
import { getDayInMonth } from "../utils/dateUtils";

export function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const { events, addEvent, deleteEvent } = useCalendarEvents();
  const days = getDayInMonth(new Date());
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold mb-4">Calendar</h1>
      <CalendarGrid
        days={days}
        events={events}
        onDeleteEvent={deleteEvent}
        onSelectDay={(date) => setSelectedDate(date)}
      />
      {selectedDate && (
        <AddEventModal
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
          onAdd={addEvent}
        />
      )}
    </div>
  );
}
