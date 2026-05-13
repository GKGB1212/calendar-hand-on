import { useState } from "react";
import type { Event } from "../types/calendar";

interface AddEventModalProps {
  date: string;
  onClose: () => void;
  onAdd: (event: Event) => void;
}

export function AddEventModal({ date, onAdd, onClose }: AddEventModalProps) {
  const [title, setTitle] = useState("");
  const handleAdd = () => {
    onAdd({
      date: date,
      id: crypto.randomUUID(),
      title: title,
    });
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-4 rounded">
        <h2>Add event for {date}</h2>
        <input
          className="border p-2 my-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  );
}
