"use client";

import { useRef, useState, type MouseEvent } from "react";
import type { hero } from "@/data/personal";
import { ArrowUpRight, CalendarIcon, LinkIcon } from "./icons";

type BookingProps = {
  booking: typeof hero.booking;
  email?: string;
};

export function BookingDialog({ booking, email }: BookingProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [calendar, setCalendar] = useState<"closed" | "loading" | "ready">("closed");

  // Keep the public link usable before hydration and for modified clicks.
  function openCalendar(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
    setCalendar("loading");
  }

  const face = (
    <>
      <CalendarIcon className="size-4.5" />
      {booking.label}
      <ArrowUpRight className="work-btn-arrow" />
    </>
  );

  return (
    <>
      <a
        href={booking.href}
        target="_blank"
        rel="noreferrer noopener"
        aria-haspopup="dialog"
        onClick={openCalendar}
        className="work-btn booking-trigger gap-2 px-3 sm:gap-2.5 sm:px-4.5"
      >
        {face}
        {/* Sweep the contrasting lettering and the marker across together. */}
        <span className="booking-fill" aria-hidden="true">{face}</span>
        <span className="sr-only"> — {booking.duration} on {booking.location}</span>
      </a>

      <dialog
        ref={dialog}
        aria-labelledby="booking-title"
        className="booking-dialog"
        onClose={() => setCalendar("closed")}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-7 sm:py-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
              <h2 id="booking-title" className="subheading">{booking.title}</h2>
              <p className="flex items-center gap-2 text-[13px] text-ink-2 sm:border-l sm:border-line-2 sm:pl-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.5" />
                  <path d="M8 4v4l2.5 1.5" strokeLinecap="round" />
                </svg>
                {booking.duration} · {booking.location}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close booking"
              onClick={() => dialog.current?.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-ink-2 hover:border-ink hover:text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 4l10 10M14 4 4 14" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="relative min-h-0 flex-1 border-y border-line">
            {calendar !== "closed" && (
              <iframe
                title="Available times and booking form"
                src={booking.embed}
                onLoad={() => setCalendar("ready")}
                className="block size-full bg-white"
              />
            )}
            {calendar === "loading" && (
              <p role="status" className="pointer-events-none absolute inset-0 grid place-items-center bg-paper text-sm text-ink-2">
                Loading available times…
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 px-4 py-1 text-[13px] sm:px-7 sm:py-2">
            <p>
              <span className="hidden text-ink-3 sm:inline">Calendar not loading? </span>
              <a href={booking.href} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline">
                Open booking page <ArrowUpRight />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
            {email && (
              <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-accent">
                <LinkIcon kind="email" /> Email me
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
