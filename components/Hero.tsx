"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { Utensils } from "lucide-react";
import { type Dish, featured } from "@/lib/restaurant";
import { StepButton, useCarousel } from "./Carousel";

function Word({ children, offset }: { children: string; offset: number }) {
  return (
    <span className="hero-word">
      {[...children].map((letter, i) => (
        <span key={i} className="letter" style={{ "--order": offset + i } as CSSProperties}>{letter}</span>
      ))}
    </span>
  );
}

// On a tap the ripple travels out from the touched letter. A mouse sweep
// plays one beat per letter without rerendering the hero on pointer movement.
function playType(event: PointerEvent<HTMLHeadingElement>) {
  if (!(event.target instanceof HTMLElement) || !event.target.classList.contains("letter")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const tap = event.type === "pointerdown";
  if (!tap && event.pointerType !== "mouse") return;
  const letters = [...event.currentTarget.querySelectorAll<HTMLElement>(".letter")];
  const origin = letters.indexOf(event.target);
  letters.forEach((letter, index) => {
    if (!tap && index !== origin) return;
    letter.getAnimations().forEach(animation => animation.cancel());
    letter.animate([
      { transform: "none" },
      { transform: "translateY(-.095em) rotate(-5deg)", color: "var(--lime)", offset: .27 },
      { transform: "translateY(.015em) rotate(2deg)", offset: .64 },
      { transform: "none" },
    ], {
      duration: 480, delay: Math.abs(index - origin) * 36, easing: "ease-in-out",
    });
  });
}

function FeaturedDish({ choose }: { choose: (dish: Dish) => void }) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const dish = featured[index];
  const step = (delta: number) => setSlide(current => ({
    index: (current.index + delta + featured.length) % featured.length,
    direction: Math.sign(delta),
  }));
  const controls = useCarousel(step);
  return (
    <aside className="featured" aria-label="Featured dishes" aria-roledescription="carousel" {...controls}>
      <a className="dish" data-direction={direction} href="#menu" aria-label={`See ${dish.name} on the menu`} onClick={() => choose(dish)}>
        <Image key={dish.image} src={`/assets/${dish.image}.webp`} unoptimized
          width={620} height={558} alt="" loading="eager" />
        <strong aria-live="polite"><span key={dish.image}>{dish.name}</span></strong>
      </a>
      <div className="carousel-controls">
        <StepButton delta={-1} subject="dish" step={step} />
        <div className="dots">
          {featured.map(({ name }, i) => (
            <button key={name} aria-label={`Show ${name}`} aria-pressed={index === i} onClick={() => step(i - index)} />
          ))}
        </div>
        <StepButton delta={1} subject="dish" step={step} />
      </div>
    </aside>
  );
}

export default function Hero({ choose }: { choose: (dish: Dish) => void }) {
  return (
    <section className="hero" aria-labelledby="headline">
      <div className="stage">
        <h1 id="headline" aria-label="Made for Meat Lovers" onPointerOver={playType} onPointerDown={playType}>
          <span className="first-line" aria-hidden="true">
            <Word offset={0}>Made</Word>{" "}<Word offset={4}>for</Word>
          </span>{" "}
          <span className="second-line" aria-hidden="true">
            <Word offset={7}>Meat</Word>{" "}<Word offset={11}>Lovers</Word>
          </span>
        </h1>
        <Image className="herb" src="/assets/parsley.webp" width={364} height={392} unoptimized alt="" />
        <Image className="chilli" src="/assets/chilli.webp" width={218} height={485} unoptimized alt="" />
        <picture>
          <source media="(max-width: 700px)" srcSet="/assets/mojos-sm.webp" />
          <Image className="portrait" src="/assets/mojos.webp" width={1122} height={1402} unoptimized
            loading="eager" fetchPriority="high" alt="A smiling diner about to bite into a flame-grilled beef skewer" />
        </picture>
        <svg className="rays" viewBox="0 0 82 65" aria-hidden="true">
          <path d="M66 31C57 1 66 -7 70 3Q72 23 69 31Q68 35 66 31Z" />
          <path d="M46 40C22 17 23 9 28 10Q35 11 49 38Q50 44 46 40Z" />
          <path d="M33 55C8 42 -4 48 3 54Q10 58 34 59Q40 58 33 55Z" />
        </svg>
        <div className="intro">
          <p>Brazilian barbecue, carved at your table in Harare.</p>
          <a className="button lime" href="#menu"><Utensils aria-hidden="true" />Explore Menu</a>
        </div>
        <FeaturedDish choose={choose} />
      </div>
    </section>
  );
}
