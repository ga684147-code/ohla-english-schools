"use client";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { countries } from "@/data/home";
const testimonialFiles = {
  Brazil: "brazil",
  Colombia: "colombia",
  France: "france",
  Russia: "russia",
  "Saudi Arabia": "saudi-arabia",
  Spain: "spain",
} satisfies Record<(typeof countries)[number], string>;

export function Testimonials() {
  const [selected, setSelected] = useState(0);
  const player = useRef<HTMLVideoElement>(null);
  const mediaPath = `/videos/testimonials/${testimonialFiles[countries[selected]]}`;

  function playTestimonial(index: number) {
    flushSync(() => setSelected(index));
    void player.current?.play().catch(() => {
      // Native controls remain available if the browser blocks playback.
    });
  }

  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="testimonial-inner">
        <div className="testimonial-copy">
          <p className="eyebrow">Testimonials</p>
          <RevealHeading as="h2" id="testimonials-title">What our students say</RevealHeading>
          <div
            role="tablist"
            aria-label="Student country"
            aria-orientation="vertical"
          >
            {countries.map((country, index) => (
              <button
                key={country}
                id={`country-${index}`}
                role="tab"
                aria-controls="country-panel"
                aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => playTestimonial(index)}
                onKeyDown={(event) => {
                  let next = index;
                  if (event.key === "ArrowDown")
                    next = (index + 1) % countries.length;
                  else if (event.key === "ArrowUp")
                    next = (index + countries.length - 1) % countries.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = countries.length - 1;
                  else return;
                  event.preventDefault();
                  setSelected(next);
                  document.getElementById(`country-${next}`)?.focus();
                }}
              >
                <Play size={16} aria-hidden="true" />
                {country}
              </button>
            ))}
          </div>
        </div>
        <div
          id="country-panel"
          className="testimonial-panel"
          role="tabpanel"
          aria-labelledby={`country-${selected}`}
          tabIndex={0}
        >
          <div className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <video
            key={mediaPath}
            ref={player}
            className="country-visual"
            aria-label={`${countries[selected]} student testimonial`}
            controls
            playsInline
            preload="none"
            poster={`${mediaPath}.webp`}
            src={`${mediaPath}.mp4`}
          />
        </div>
      </div>
    </section>
  );
}
