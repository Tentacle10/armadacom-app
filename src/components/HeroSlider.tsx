// components/HeroSlider.tsx
"use client";

import React, { useEffect, useRef } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

import type { KeenSliderOptions } from "keen-slider/react";

type HeroSliderProps<T> = {
  slides: T[] | null;
  renderSlide: (slide: T, index: number) => React.ReactNode;
  loop?: boolean;
  mode?: "snap" | "free";
  spacing?: number;
  perView?: number | "auto";
  className?: string;
  breakpoints?: { [key: string]: Omit<KeenSliderOptions, "breakpoints"> };
  autoplay?: {
    delay?: number; // in ms
    pauseOnHover?: boolean;
  };
  sliderOptions?: KeenSliderOptions;
};

const HeroSlider = <T,>({
  slides,
  renderSlide,
  loop = true,
  mode = "snap",
  spacing = 15,
  perView = 1,
  className = "",
  breakpoints,
  autoplay,
  sliderOptions = {},
}: HeroSliderProps<T>) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [keenRef, slider] = useKeenSlider<HTMLDivElement>({
    loop,
    mode,
    slides: {
      perView,
      spacing,
    },
    breakpoints,
    ...sliderOptions,
  });

  // Autoplay handler
  useEffect(() => {
    if (!slider.current || !autoplay) return;

    let timeout: NodeJS.Timeout;
    let mouseOver = false;

    const clear = () => timeout && clearInterval(timeout);

    const next = () => {
      if (slider.current) {
        slider.current.next();
      }
    };

    const start = () => {
      clear();
      timeout = setInterval(() => {
        if (!mouseOver) next();
      }, autoplay.delay || 3000);
    };

    start();

    const sliderEl = sliderRef.current;
    if (autoplay.pauseOnHover && sliderEl) {
      sliderEl.addEventListener("mouseenter", () => (mouseOver = true));
      sliderEl.addEventListener("mouseleave", () => (mouseOver = false));
    }

    return () => {
      clear();
      if (sliderEl) {
        sliderEl.removeEventListener("mouseenter", () => (mouseOver = true));
        sliderEl.removeEventListener("mouseleave", () => (mouseOver = false));
      }
    };
  }, [slider, autoplay]);

  return (
    <div
      ref={(node) => {
        sliderRef.current = node;
        keenRef(node);
      }}
      className={`keen-slider overflow-hidden ${className}`}
    >
      {Array.isArray(slides) &&
        slides.length > 0 &&
        slides.map((slide, i) => (
          <div key={i} className="keen-slider__slide flex justify-center">
            {renderSlide(slide, i)}
          </div>
        ))}
    </div>
  );
};

export default HeroSlider;
