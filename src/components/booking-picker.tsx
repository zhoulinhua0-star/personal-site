import { useMemo, useRef, useState } from "react";
import type { hero } from "@/data/personal";
import { ArrowUpRight } from "./icons";

type Booking = typeof hero.booking;
type PickerProps = { booking: Booking; email?: string; now: Date };

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = new Intl.DateTimeFormat("en-US", { month: "long" });
const dates = new Intl.DateTimeFormat("en-US", { dateStyle: "full" });

// Group Linhua's regular hours by the visitor's local date. Include the
// adjacent days because a meeting may cross midnight in either direction.
function monthTimes(month: Date, now: Date, hours: Booking["hours"]) {
  const easternHour = new Intl.DateTimeFormat("en-US", {
    timeZone: hours.zone, hour: "numeric", hourCycle: "h23",
  });
  const year = month.getFullYear();
  const index = month.getMonth();
  const count = new Date(year, index + 1, 0).getDate();
  const days = Array.from({ length: count }, (_, i) => ({
    date: new Date(year, index, i + 1), times: [] as Date[],
  }));

  for (let day = 0; day <= count + 1; day++) {
    const noon = new Date(Date.UTC(year, index, day, 12));
    if (noon.getUTCDay() === 0 || noon.getUTCDay() === 6) continue;
    // Noon UTC is always the same weekday in New York, including across DST.
    const offset = 12 - Number(easternHour.format(noon));
    for (let minute = hours.start * 60; minute < hours.end * 60; minute += hours.minutes) {
      const time = new Date(Date.UTC(year, index, day, offset, minute));
      if (time > now && time.getMonth() === index) days[time.getDate() - 1].times.push(time);
    }
  }
  return days;
}

export function BookingPicker({ booking, email, now }: PickerProps) {
  const timePanel = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [day, setDay] = useState<number>();
  const [slot, setSlot] = useState<Date>();
  const [use24, setUse24] = useState(false);
  const days = useMemo(() => monthTimes(
    new Date(now.getFullYear(), now.getMonth() + page, 1), now, booking.hours,
  ), [booking.hours, page, now]);
  const start = days[0].date;
  const selected = day ? days[day - 1] : days.find((item) => item.times.length);
  const clock = new Intl.DateTimeFormat("en-US", {
    hour: use24 ? "2-digit" : "numeric", minute: "2-digit", hourCycle: use24 ? "h23" : "h12",
  });
  const zone = clock.resolvedOptions().timeZone.replaceAll("_", " ");
  const preference = slot && `${dates.format(slot)} at ${clock.format(slot)} (${zone})`;

  function changeMonth(delta: number) {
    setPage(page + delta);
    setDay(undefined);
    setSlot(undefined);
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto border-y border-line px-4 py-4 sm:flex-auto sm:px-7">
      <p className="mb-4 text-sm text-ink-2">
        Pick a preferred time. Google Calendar confirms availability.
      </p>
      <div className="picker">
        <div className="picker-month">
          <div className="flex items-center">
            <h3 aria-live="polite" className="mr-auto text-lg font-semibold">
              {months.format(start)} <span className="font-normal text-ink-3">{start.getFullYear()}</span>
            </h3>
            {[-1, 1].map((delta) => (
              <button key={delta} type="button" disabled={page + delta < 0}
                className="grid size-11 place-items-center rounded-sm enabled:hover:bg-paper-3 disabled:opacity-30"
                aria-label={delta < 0 ? "Previous month" : "Next month"}
                onClick={() => changeMonth(delta)}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={delta < 0 ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} />
                </svg>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {weekdays.map((name) => <span key={name} className="label">{name}</span>)}
            {days.map(({ date, times }, i) => (
              <button key={i} type="button" className="picker-day"
                style={i === 0 ? { gridColumnStart: start.getDay() + 1 } : undefined}
                aria-label={dates.format(date)} aria-pressed={selected?.date === date}
                disabled={!times.length} onClick={() => { setDay(i + 1); setSlot(undefined); }}>
                {i + 1}
              </button>
            ))}
          </div>
          <p className="mono-xs text-ink-3">Local time · {zone}</p>
        </div>
        <div className="picker-times focus:outline-none" ref={timePanel} tabIndex={-1} aria-label="Preferred time" role="group">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-semibold" aria-live="polite">
              {selected ? `${weekdays[selected.date.getDay()]} ${selected.date.getDate()}` : "No times left"}
            </h3>
            <div className="flex rounded-sm bg-paper-3 p-0.5 text-xs font-medium">
              {[false, true].map((value) => (
                <button key={String(value)} type="button" aria-pressed={value === use24}
                  className="h-8 w-11 rounded-sm text-ink-2 aria-pressed:bg-paper-2 aria-pressed:text-ink aria-pressed:shadow-card"
                  onClick={() => setUse24(value)}>{value ? "24h" : "12h"}</button>
              ))}
            </div>
          </div>
          {!selected ? (
            <button type="button" className="text-sm text-accent" onClick={() => changeMonth(1)}>Show next month →</button>
          ) : slot ? (
            <div className="space-y-3 text-sm">
              <p className="font-semibold">{preference}</p>
              <p className="text-ink-2">Choose this time again on Google Calendar if it’s available.</p>
              <a className="flex min-h-11 items-center justify-center gap-1 rounded-sm bg-ink font-medium text-paper"
                href={booking.href} target="_blank" rel="noreferrer noopener">
                Check availability <ArrowUpRight />
              </a>
              {email && (
                <a className="block text-center text-accent hover:underline"
                  href={`mailto:${email}?subject=${encodeURIComponent("Google Meet request")}&body=${encodeURIComponent("Hi Linhua,\n\nWould " + preference + " work for a Google Meet?")}`}>
                  Request this time by email
                </a>
              )}
              <button type="button" className="min-h-11 w-full underline underline-offset-4" onClick={() => setSlot(undefined)}>Change time</button>
            </div>
          ) : (
            <div key={selected.date.getTime()} className="picker-list">
              {selected.times.map((time) => (
                <button key={time.getTime()} type="button" className="min-h-11 rounded-sm border border-line-2 text-sm font-medium hover:border-ink hover:bg-paper-3"
                  onClick={() => {
                    setSlot(time);
                    timePanel.current?.focus({ preventScroll: true });
                    timePanel.current?.scrollIntoView({ block: "nearest" });
                  }}>
                  {clock.format(time)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
