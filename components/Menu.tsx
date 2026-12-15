"use client";

import Image from "next/image";
import { RotateCw } from "lucide-react";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import { menu, type Category } from "@/lib/restaurant";
import { BookButton } from "./Navigation";

export type MenuChoice = { category: Category; image?: string; direction?: number };

function Turntable({ image, step }: { image: string; step: (delta: number) => void }) {
  const start = useRef<{ x: number; pointer: number } | null>(null);
  const swiped = useRef(false);

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    start.current = { x: event.clientX, pointer: event.pointerId };
    swiped.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLButtonElement>) {
    if (start.current?.pointer !== event.pointerId) return;
    const distance = event.clientX - start.current.x;
    const rotation = Math.min(80, Math.max(-80, distance * .4));
    event.currentTarget.style.setProperty("--drag", `${rotation}deg`);
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (start.current?.pointer !== event.pointerId) return;
    const distance = event.clientX - start.current.x;
    start.current = null;
    event.currentTarget.style.removeProperty("--drag");
    if (event.type === "pointerup" && Math.abs(distance) >= 32) {
      swiped.current = true;
      step(distance < 0 ? 1 : -1);
    }
  }

  return (
    <button type="button" className="menu-photo" data-reveal
      aria-label="Spin the menu to the next category"
      onPointerDown={grab} onPointerMove={drag} onPointerUp={release} onPointerCancel={release}
      onClick={event => {
        // Pointer capture also delivers a click after a swipe. Keyboard clicks have no tap count.
        if (!swiped.current || event.detail === 0) step(1);
        swiped.current = false;
      }}>
      <span className="platter" key={image}>
        <Image unoptimized draggable={false} className={image === "caipirinha" ? "drink" : ""}
          src={`/assets/${image}.webp`} width={620} height={558} alt="" />
        <svg className="plate-marks" viewBox="0 0 100 100" aria-hidden="true">
          <path pathLength="1" d="M5 39 A48 48 0 0 1 36 7" />
          <path pathLength="1" d="M95 61 A48 48 0 0 1 64 93" />
        </svg>
      </span>
      <span className="spin-label"><RotateCw aria-hidden="true" /> Spin the menu</span>
    </button>
  );
}

export default function Menu({ choice, select, book }: {
  choice: MenuChoice;
  select: (choice: MenuChoice) => void;
  book: () => void;
}) {
  const index = menu.findIndex(item => item.id === choice.category);
  const section = menu[index];
  const step = (delta: number) => {
    const next = menu[(index + delta + menu.length) % menu.length];
    select({ category: next.id, direction: Math.sign(delta) || 1 });
  };
  return (
    <section id="menu" className="menu bg-green text-cream" aria-labelledby="menu-title"
      data-direction={choice.direction ?? 1}>
      <div className="wrap">
        <h2 className="text-center" id="menu-title" data-reveal>
          <span className="headline-line">On the menu</span>
        </h2>
        <div className="categories mx-auto grid w-fit rounded-full bg-dark" role="group" aria-label="Menu categories">
          <span className="category-track" aria-hidden="true">
            <span style={{ width: `${100 / menu.length}%`, transform: `translateX(${index * 100}%)` }} />
          </span>
          {menu.map(({ id, title }, i) => (
            <button key={id} data-category={id} aria-pressed={id === section.id} onClick={() => step(i - index)}>
              {title}
            </button>
          ))}
        </div>
        <div className="menu-layout mx-auto grid max-w-[1270px] items-center">
          <Turntable image={choice.image ?? section.image} step={step} />
          <div className="menu-content self-start">
            <div id="menu-list" aria-live="polite" data-reveal>
              <div key={section.id} data-list={section.id}>
                {section.items.map((item, i) => (
                  <article key={item.name} className="border-b border-cream/30" style={{ "--order": i } as CSSProperties}>
                    <h3 className="flex items-baseline justify-between">
                      {item.name}{item.price && <span className="text-lime">${item.price}</span>}
                    </h3>
                    <p className="text-pretty font-normal">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <p className="menu-note">Sample menu in USD. Please confirm prices and availability when booking.</p>
            <BookButton book={book} />
          </div>
        </div>
      </div>
    </section>
  );
}
