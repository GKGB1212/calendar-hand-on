import type { Event } from "../types/calendar";

interface CalendarGridProps {
  days: Date[];
  events: Event[];
  onSelectDay: (date: string) => void;
  onDeleteEvent: (id: string) => void;
}
export function CalendarGrid({
  days,
  events,
  onSelectDay,
  onDeleteEvent,
}: CalendarGridProps) {
  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((day) => {
        const dateStr = day.toISOString().split("T")[0];
        const dayEvents = events.filter((e) => e.date === dateStr);
        return (
          <div
            key={dateStr}
            className="border p-2 min-h-[100px] cursor-pointer"
            onClick={() => onSelectDay(dateStr)}
          >
            <div className="font-bold">{day.getDate()}</div>
            {dayEvents.map((event) => (
              <div key={event.id} className="bg-blue-200 p-1 mt-1 text-sm">
                {event.title}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteEvent(event.id);
                  }}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
