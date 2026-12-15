"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays } from "lucide-react";

export function Brand() {
  return (
    <a href="#home" className="brand" title="Mojo’s Restaurant home">
      <span>Mojo’s</span> <small>Restaurant</small>
    </a>
  );
}

export function BookButton({ book, header }: { book: () => void; header?: boolean }) {
  return (
    <button type="button" className={header ? "button book" : "button lime"} onClick={book} aria-haspopup="dialog">
      <CalendarDays aria-hidden="true" />Book a Table
    </button>
  );
}

export default function Navigation({ book, gallery }: { book: () => void; gallery: () => void }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    const mobile = matchMedia("(max-width: 700px)");
    mobile.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      mobile.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header id="home" className="header" ref={header}>
      <div className="topbar wrap">
        <Brand />
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main" onClick={() => setOpen(false)}>
          <a className="home-link" href="#home">Home</a>
          <a href="#story">Our Story</a>
          <a href="#menu">Menu</a>
          <button type="button" aria-haspopup="dialog" onClick={() => {
            if (open) toggle.current?.focus();
            gallery();
          }}>Gallery</button>
          <a href="#visit">Visit Us</a>
        </nav>
        <BookButton header book={book} />
        <button type="button" ref={toggle} className="toggle" aria-expanded={open}
          aria-controls="nav" aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
