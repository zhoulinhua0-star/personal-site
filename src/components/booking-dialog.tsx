"use client";

import { useRef, useState, type MouseEvent } from "react";
import type { hero } from "@/data/personal";
import { BookingPicker, gmailCompose } from "./booking-picker";
import { ArrowUpRight, CalendarIcon, LinkIcon } from "./icons";

type BookingProps = {
  booking: typeof hero.booking;
  email?: string;
};

export function BookingDialog({ booking, email }: BookingProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const [openedAt, setOpenedAt] = useState<Date | null>(null);

  // Keep the public link usable before hydration and for modified clicks.
  function openCalendar(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
    setOpenedAt(new Date());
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
        onClose={() => setOpenedAt(null)}
        // Close on a backdrop click only when the press also started there, so a
        // text selection dragged out of the panel does not dismiss it.
        onPointerDown={(event) => { pressedBackdrop.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (pressedBackdrop.current && event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex flex-col">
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

          {openedAt && <BookingPicker booking={booking} email={email} now={openedAt} />}

          <div className="flex flex-wrap items-center justify-between gap-x-3 px-4 py-1 text-[13px] sm:px-7 sm:py-2">
            <p>
              <span className="hidden text-ink-3 sm:inline">Want to book directly? </span>
              <a href={booking.href} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline">
                Open booking page <ArrowUpRight />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
            {email && (
              <a href={gmailCompose(email, "Google Meet request")} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-accent">
                <LinkIcon kind="email" /> Email me
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
