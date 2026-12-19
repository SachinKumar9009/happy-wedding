import { CalendarPlus, Download } from "lucide-react";
import { weddingData } from "../config/weddingData";

function toUtcStamp(dateText, timeText) {
  const [day, monthName, year] = dateText.split(" ");
  const months = { January: 0, February: 1, March: 2, April: 3, May: 4, June: 5, July: 6, August: 7, September: 8, October: 9, November: 10, December: 11 };
  const match = timeText.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  let hour = Number(match?.[1] || 10);
  const minute = Number(match?.[2] || 0);
  if (match?.[3].toUpperCase() === "PM" && hour !== 12) hour += 12;
  if (match?.[3].toUpperCase() === "AM" && hour === 12) hour = 0;
  // Convert the invitation's India local time (UTC+05:30) to UTC for ICS.
  return new Date(Date.UTC(Number(year), months[monthName], Number(day), hour - 5, minute - 30));
}

const stamp = (date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const escapeIcs = (value = "") => String(value).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

function downloadCalendar(events) {
  const entries = events.map((event) => {
    const start = toUtcStamp(event.date, event.time);
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    return [
      "BEGIN:VEVENT",
      `UID:${event.id}-${weddingData.wedding.date}@wedding-invitation`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${escapeIcs(event.name)}`,
      `LOCATION:${escapeIcs(`${event.venue}, ${event.address}`)}`,
      `DESCRIPTION:${escapeIcs(event.description)}`,
      "END:VEVENT",
    ].join("\r\n");
  });
  const content = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//Events//EN", "CALSCALE:GREGORIAN", ...entries, "END:VCALENDAR"].join("\r\n");
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = events.length === 1 ? `${events[0].id}-wedding-event.ics` : "wedding-celebrations.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function CalendarSection() {
  return (
    <section id="calendar" className="relative border-y border-[#DFC89B] bg-[#FFFDF8] px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A67B28]">Save the celebrations</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#7D1D2C] sm:text-4xl">Add to Your Calendar</h2>
        <p className="mx-auto mt-3 max-w-xl text-xs text-[#6C5A55]">Save the wedding celebrations so you can be part of every special moment.</p>
        <button onClick={() => downloadCalendar(weddingData.events)} className="mt-6 inline-flex min-h-9 items-center gap-2 rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF4E8] shadow-lg transition hover:-translate-y-0.5">
          <CalendarPlus size={15} /> Add All Events
        </button>
        <div className="mt-7 grid gap-3 text-left sm:grid-cols-2 grid-cols-2">
          {weddingData.events.map((event) => (
            <div key={event.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#DFC89B] bg-[#FAF4E8] p-4">
              <div><p className="font-serif text-md font-semibold text-[#7D1D2C]">{event.name}</p><p className="text-xs text-[#6C5A55]">{event.date} · {event.time}</p></div>
              <button aria-label={`Download calendar event for ${event.name}`} title="Add event to calendar" onClick={() => downloadCalendar([event])} className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#C6973F] bg-white text-[#7D1D2C] hover:bg-[#F2E6D0]"><Download size={14}/></button>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-[#806F66]">Calendar times use India Standard Time. Event duration is set to two hours as a default.</p>
      </div>
    </section>
  );
}
