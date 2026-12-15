"use client";

import { useState, type FormEvent } from "react";
import { availability, firstDate, requestText } from "@/lib/booking";
import { restaurant } from "@/lib/restaurant";
import Dialog from "./Dialog";

export default function Booking({ close }: { close: () => void }) {
  const [day, setDay] = useState(firstDate);
  const [preferred, setPreferred] = useState("18:00");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const { today, times, warning } = availability(day);
  const time = times.includes(preferred) ? preferred : (times[0] ?? "");

  function prepare(event: FormEvent<HTMLFormElement>) {
    const fields = event.currentTarget.elements;
    const chosen = (fields.namedItem("time") as HTMLSelectElement).value;
    if (!availability(day).times.includes(chosen)) {
      event.preventDefault();
      setReady(false);
      setNote("Please check the time again. That time has passed.");
      return;
    }
    // Only the message field has a name, so the browser sends one query parameter.
    const name = (fields.namedItem("guest") as HTMLInputElement).value;
    const guests = (fields.namedItem("guests") as HTMLSelectElement).value;
    (fields.namedItem("text") as HTMLInputElement).value = requestText(name, guests, day, chosen);
    setNote("Send your request in WhatsApp and wait for the restaurant to confirm your table.");
    setReady(true);
  }

  return (
    <Dialog id="booking" label="booking form" close={close}>
      <h2>Book a Table</h2>
      <p>Send a request on WhatsApp. Your table is booked once Mojo’s confirms.</p>
      <form id="booking-form" className="mt-6 mb-4 grid grid-cols-2 gap-4"
        action={`https://wa.me/${restaurant.phone}`} method="get" target="_blank" rel="noopener noreferrer"
        onChange={() => { setReady(false); setNote(""); }} onSubmit={prepare}>
        <label className="col-span-full">Your name
          <input id="guest" type="text" required maxLength={70} placeholder="Name for the booking"
            autoComplete="name" pattern={".*\\S.*"} />
        </label>
        <label className="col-span-full">Date
          <input id="date" type="date" min={today} value={day} required
            onChange={event => setDay(event.target.value)} />
        </label>
        <label>Time in Harare
          <select id="time" required disabled={!!warning} value={time} onChange={event => setPreferred(event.target.value)}>
            {warning ? <option value="">Closed</option> : times.map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Guests
          <select id="guests" required defaultValue="2">
            {Array.from({ length: 20 }, (_, i) => <option key={i}>{i === 19 ? "20+" : i + 1}</option>)}
          </select>
        </label>
        <input type="hidden" name="text" id="message" />
        <p id="booking-note" className={`col-span-full ${ready ? "ready" : ""}`} role="status">{warning || note}</p>
        <button type="submit" disabled={!!warning}
          className="button dark col-span-full disabled:cursor-not-allowed disabled:opacity-60">Continue to WhatsApp</button>
      </form>
      <p className="call text-center">Or call <a href={`tel:+${restaurant.phone}`}>{restaurant.phoneLabel}</a></p>
    </Dialog>
  );
}
