"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize } from "lucide-react";
import { photos } from "@/lib/restaurant";
import Dialog from "./Dialog";
import { StepButton, useCarousel } from "./Carousel";

export function Photo({ index, open }: { index: number; open: (index: number) => void }) {
  const photo = photos[index];
  const wide = photo.src === "garden";
  return (
    <button type="button" className={wide ? "garden" : undefined} data-reveal={wide || undefined}
      aria-label={`Enlarge photo of ${photo.alt.toLowerCase()}`} aria-haspopup="dialog" onClick={() => open(index)}>
      <Image unoptimized src={`/assets/${photo.src}.webp`} width={wide ? 1536 : 509} height={1024} alt={photo.alt} />
      <Maximize aria-hidden="true" />
    </button>
  );
}

export default function Gallery({ start, close }: { start: number; close: () => void }) {
  const [{ index, direction }, setSlide] = useState({ index: start, direction: 0 });
  const step = (delta: number) => setSlide(current => ({
    index: (current.index + delta + photos.length) % photos.length,
    direction: delta,
  }));
  const { src, alt } = photos[index];
  const { onKeyDown, ...touchControls } = useCarousel(step);

  return (
    <Dialog id="gallery" label="photo gallery" close={close} onKeyDown={onKeyDown}>
      <div {...touchControls}>
        <figure className="text-center" data-direction={direction}>
          <Image key={src} unoptimized src={`/assets/${src}.webp`}
            width={src === "garden" ? 1536 : 509} height={1024} loading="eager" alt="" />
          <figcaption className="mt-4" aria-live="polite"><span key={src}>{alt}</span></figcaption>
        </figure>
        <StepButton delta={-1} subject="photo" step={step} />
        <StepButton delta={1} subject="photo" step={step} />
      </div>
    </Dialog>
  );
}
