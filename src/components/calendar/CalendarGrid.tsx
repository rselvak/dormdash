"use client";

import { useEffect, useState } from "react";

type Event = {
  id: string;
  name: string;
  date: string; // yyyy-mm-dd
  time: string;
  dueDate: string;
  payment: boolean;
  totalCost?: string;
  individualCost?: string;
  type: "Car Pool" | "Bus Pool" | "Uber Pool" | "Ride Share" | "Vote";
  college?: string;
  maxPeople?: number;
  published: boolean;
};

type CalendarDay = {
  day: number;
  date: string;
  events: Event[];
  hasEvents: boolean;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({ events }: { events: Event[] }) {
  const [month, setMonth] = useState<Date>(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    time: "",
    dueDate: "",
    payment: false,
    totalCost: "",
    individualCost: "",
    type: "Car Pool" as "Car Pool" | "Bus Pool" | "Uber Pool" | "Ride Share" | "Vote",
    college: "",
    maxPeople: null,
  });

  const [formErrors, setFormErrors] = useState<{
    dueDate?: string;
    name?: string;
    college?: string;
  }>({});

  // Compute days directly in render - no setState in effect
  const computeDays = () => {
    const year = month.getFullYear();
    const monthIdx = month.getMonth();

    const filtered = events.filter((e) => {
      const evDate = new Date(e.date);
      return evDate.getFullYear() === year && evDate.getMonth() === monthIdx;
    });

    // Group by day
    const dayMap = new Map<string, Event[]>();
    filtered.forEach((e) => {
      const d = new Date(e.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (!dayMap.has(key)) dayMap.set(key, []);
      dayMap.get(key)!.push(e);
    });

    // Build days array
    const firstDay = new Date(year, monthIdx, 1);
    const lastDay = new Date(year, monthIdx + 1, 0);
    const totalDays = lastDay.getDate();
    const startingWeekday = firstDay.getDay(); // 0 = Sunday

    const daysArray: (CalendarDay | null)[] = [];

    // Add empty days from previous month
    for (let i = 0; i < startingWeekday; i++) {
      daysArray.push(null);
    }

    // Add days of current month
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(monthIdx + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dayEvents = dayMap.get(dateStr) || [];
      daysArray.push({
        day: d,
        date: dateStr,
        events: dayEvents,
        hasEvents: dayEvents.length > 0,
      });
    }

    // Fill to 42 cells (6 weeks)
    while (daysArray.length < 42) {
      daysArray.push(null);
    }

    return daysArray;
  };

  const days = computeDays();

  const handleSelect = (day: Date) => {
    setSelectedDay(day);
    setShowForm(true);
    const y = day.getFullYear();
    const m = String(day.getMonth() + 1).padStart(2, "0");
    const d = String(day.getDate()).padStart(2, "0");
    setNewEvent({
      ...newEvent,
      date: `${y}-${m}-${d}`,
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { value, name } = e.target;
    setNewEvent({
      ...newEvent,
      [name]: value,
    });

    // Clear name error when user types
    if (name === "name") {
      setFormErrors({ ...formErrors, name: undefined });
    }

    // Validate dueDate is not greater than event date
    if (name === "dueDate" && newEvent.date && value) {
      const dueDate = new Date(value);
      const eventDate = new Date(newEvent.date);
      if (dueDate > eventDate) {
        setFormErrors({ dueDate: "Respond by date cannot be after the event date" });
      } else {
        setFormErrors({ dueDate: undefined });
      }
    } else if (name === "date") {
      // When event date changes, clear any existing dueDate error if dueDate is now valid
      if (newEvent.dueDate) {
        const dueDate = new Date(newEvent.dueDate);
        const eventDate = new Date(value);
        if (dueDate > eventDate) {
          setFormErrors({ dueDate: "Respond by date cannot be after the event date" });
        } else {
          setFormErrors({ dueDate: undefined });
        }
      } else {
        setFormErrors({ dueDate: undefined });
      }
    }

    // Clear college error when user types
    if (name === "college") {
      setFormErrors({ ...formErrors, college: undefined });
    }
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as "Car Pool" | "Bus Pool" | "Uber Pool" | "Ride Share" | "Vote";
    setNewEvent({ ...newEvent, type: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Generate default name if not provided
    let eventName = newEvent.name?.trim();
    if (!eventName) {
      // Include college if selected, otherwise just type + date
      const collegePart = newEvent.college ? `-${newEvent.college}` : "";
      eventName = `${newEvent.type} event${collegePart} on ${newEvent.date}`;
    }

    // Validate required fields
    if (!newEvent.date || !newEvent.time) {
      alert("Please fill in date and time.");
      return;
    }

    if (!newEvent.college) {
      alert("Please select a college.");
      return;
    }

    // Validate dueDate is not greater than event date
    if (formErrors.dueDate) {
      alert(formErrors.dueDate);
      return;
    }
  };

  if (showForm && selectedDay) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur z-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4 shadow-2xl">
          <h3 className="text-xl font-semibold mb-4">Create Event</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Event Name</label>
              <input
                name="name"
                value={newEvent.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded"
              />
              {formErrors.name && (
                <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Event Type</label>
                <select
                  name="type"
                  value={newEvent.type}
                  onChange={handleTypeChange}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="Car Pool">Car Pool</option>
                  <option value="Bus Pool">Bus Pool</option>
                  <option value="Uber Pool">Uber Pool</option>
                  <option value="Ride Share">Ride Share</option>
                  <option value="Vote">Vote</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">College</label>
                <select
                  name="college"
                  value={newEvent.college}
                  onChange={(e) => setNewEvent({ ...newEvent, college: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="">Select College</option>
                  <option value="College of Engineering">College of Engineering</option>
                  <option value="College of Arts & Sciences">College of Arts & Sciences</option>
                  <option value="College of Business">College of Business</option>
                  <option value="College of Education">College of Education</option>
                  <option value="College of Nursing">College of Nursing</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                <input
                  type="checkbox"
                  checked={true}
                  onChange={(e) => setNewEvent({ ...newEvent })}
                  className="rounded"
                />
                All Day Event
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Event Date</label>
                <input
                  name="date"
                  type="date"
                  value={newEvent.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Respond by</label>
                <input
                  name="dueDate"
                  type="date"
                  value={newEvent.dueDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded"
                />
                {formErrors.dueDate && (
                  <p className="mt-1 text-xs text-red-600">{formErrors.dueDate}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Payment</label>
              <input
                type="checkbox"
                checked={newEvent.payment}
                onChange={(e) => setNewEvent({ ...newEvent, payment: e.target.checked })}
                className="rounded"
              />
            </div>
            {newEvent.payment && (
              <div>
                <label className="block text-sm font-medium mb-1">Total Cost</label>
                <input
                  name="totalCost"
                  value={newEvent.totalCost || ""}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
            )}
            {newEvent.payment && (
              <div>
                <label className="block text-sm font-medium mb-1">Individual Cost</label>
                <input
                  name="individualCost"
                  value={newEvent.individualCost || ""}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Max Participants</label>
              <input
                name="maxPeople"
                type="number"
                value={newEvent.maxPeople ?? ""}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-accent text-accent-foreground px-4 py-2 rounded hover:bg-accent/90"
              >
                Publish Event
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setSelectedDay(null);
                  setNewEvent({
                    name: "",
                    date: "",
                    time: "",
                    dueDate: "",
                    payment: false,
                    totalCost: "",
                    individualCost: "",
                    type: "Car Pool",
                    college: "",
                    maxPeople: null,
                  });
                }}
                className="flex-1 bg-border px-4 py-2 rounded hover:bg-border/90"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setMonth(new Date(new Date().setMonth(new Date().getMonth() - 1)))}
          className="prev-month hover:text-accent transition-colors"
        >
          ← Prev
        </button>
        <h2 className="text-xl font-semibold">
          {month.toLocaleString("default", { month: "long" })} {month.getFullYear()}
        </h2>
        <button
          onClick={() => setMonth(new Date(new Date().setMonth(new Date().getMonth() + 1)))}
          className="next-month hover:text-accent transition-colors"
        >
          Next →
        </button>
      </div>

      <div className="grid grid-cols-7">
        {WEEKDAYS.map((day) => (
          <div key={day} className="text-xs font-medium text-muted py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, i) => {
          if (!day) {
            return <div key={i} className="h-6 border border-border/20"></div>;
          }
          const isToday =
            day.day === new Date().getDate() &&
            month.getMonth() === new Date().getMonth() &&
            month.getFullYear() === new Date().getFullYear();

          return (
            <div
              key={i}
              className={`border rounded-sm ${day.hasEvents ? "bg-accent/10" : isToday ? "bg-primary/10" : "bg-background"}`}
              onClick={() => handleSelect(new Date(day.date))}
              aria-label={
                day.events.length > 0
                  ? `Click to view ${day.events.length} event${day.events.length > 1 ? "s" : ""} on ${day.date}`
                  : `Day ${day.day} of ${month.toLocaleString("default", { month: "long" })} ${month.getFullYear()}`
              }
            >
              <span className="block py-1 text-sm font-medium">
                {day.day}
              </span>
              {day.events.length > 0 && (
                <div className="mt-1 text-xs text-accent">
                  {day.events.length} event{day.events.length !== 1 ? "s" : ""}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}