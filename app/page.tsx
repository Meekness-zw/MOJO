"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import Navigation, { Brand } from "@/components/Navigation";
import Hero from "@/components/Hero";
import Menu, { type MenuChoice } from "@/components/Menu";
import Gallery, { Photo } from "@/components/Gallery";
import Booking from "@/components/Booking";
import { restaurant } from "@/lib/restaurant";

export default function Home() {
  const [photo, setPhoto] = useState<number | null>(null);
  const [booking, setBooking] = useState(false);
  const [choice, setChoice] = useState<MenuChoice>({ category: "rodizio" });
  const book = () => setBooking(true);

  // Only decorate elements after they reach the viewport. Content remains
  // visible without JS and when a visitor jumps straight to a section.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-seen", "");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -24px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#menu" className="skip">Skip to menu</a>
      <Navigation book={book} gallery={() => setPhoto(0)} />
      <main className="bg-green">
        <Hero choose={setChoice} />
        <section id="story" className="story relative isolate bg-cream text-center" aria-labelledby="story-title">
          <div className="wrap">
            <h2 id="story-title" data-reveal>
              <span className="headline-line">Brazilian fire.</span><br />
              <span className="headline-line">Harare <span className="marked-word">soul.
                <svg viewBox="0 0 180 22" aria-hidden="true">
                  <path pathLength="1" d="M5 17 Q73 -1 174 6 Q95 5 43 17" />
                </svg>
              </span></span>
            </h2>
            <div className="photos relative grid items-center" data-reveal>
              {[0, 1, 2].map(index => <Photo key={index} index={index} open={setPhoto} />)}
            </div>
            <p className="story-copy mx-auto max-w-[42em] text-pretty">
              In our garden on East Road, we serve barbecue the Brazilian way. Choose the full rodízio
              and we’ll bring skewers of beef, lamb, pork and chicken straight from the fire to your table.
              Just flip your card when you’re ready for a break.
            </p>
          </div>
        </section>
        <Menu choice={choice} select={setChoice} book={book} />
        <section id="visit" className="bg-cream" aria-labelledby="visit-title">
          <div className="visit wrap grid items-center">
            <div>
              <h2 id="visit-title" data-reveal><span className="headline-line">Visit us</span></h2>
              <address className="not-italic">
                <p>Mojo’s Restaurant<br />{restaurant.address}</p>
                <a className="telephone" href={`tel:+${restaurant.phone}`}>
                  <Phone aria-hidden="true" />{restaurant.phoneLabel}
                </a>
              </address>
              <dl className="border-y border-ink/30">
                <div className="flex justify-between"><dt>Monday – Saturday</dt><dd>{restaurant.openingHour} am – {restaurant.closingHour - 12} pm</dd></div>
                <div className="flex justify-between"><dt>Sunday</dt><dd>Closed</dd></div>
              </dl>
              <a className="button dark" target="_blank" rel="noopener noreferrer" href={restaurant.directions}>
                <MapPin aria-hidden="true" />Get Directions
              </a>
            </div>
            <Photo index={3} open={setPhoto} />
          </div>
        </section>
      </main>
      <footer className="bg-dark text-cream">
        <div className="wrap flex items-center justify-between gap-4">
          <Brand />
          <p>Website concept <span>·</span> Illustrative imagery</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
      {booking && <Booking close={() => setBooking(false)} />}
      {photo !== null && <Gallery start={photo} close={() => setPhoto(null)} />}
    </>
  );
}
