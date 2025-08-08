"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { banner_data } from "@/data";
import Button from "@/components/Button";
import Section from "@/components/Section";
import HeroSlider from "@/components/HeroSlider";
import { BannerItem } from "@/app/api/banner/route";

const animation = { duration: 8000, easing: (t: number) => t };

const Banner = () => {
  const [banner, setBanner] = useState<BannerItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/banner")
      .then((res) => res.json())
      .then((data) => setBanner(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section
      id="home"
      title={
        <div className="flex flex-col items-center gap-1">
          <div className="text-gray-400">{banner_data.subtitle}</div>
          <div className="flex flex-col xl:flex-row items-center gap-auto md:gap-3 text-2xl md:text-3xl/10">
            <div className="font-bold">{banner_data.title1}</div>{" "}
            <div className="font-thin text-center text-lg/10 md:text-3xl/10">
              {banner_data.title2}
            </div>
          </div>
        </div>
      }
      action={
        <Button
          className="shadow-lg bg-primary text-white hover:bg-primary/80"
          label={"Selengkapnya"}
          onClick={() => {
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      }
      classSection="relative bg-white min-h-screen"
      className="justify-around isolate before:absolute before:-z-10 before:content-[''] before:w-[600px] before:aspect-square before:bg-gray-300 before:rounded-full before:opacity-20 before:-top-5 before:-left-80 after:absolute after:content-[''] after:w-[800px] after:aspect-square after:bg-gray-300 after:rounded-full after:opacity-20 after:-bottom-130 md:after:-bottom-60 after:-right-100 md:after:-right-60 after:-z-10"
    >
      <>
        <div className="flex flex-col gap-6 md:gap-2 items-center">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500"></span>
            </div>
          ) : (
            <HeroSlider
              slides={banner}
              autoplay={{ delay: 4000, pauseOnHover: true }}
              perView={1}
              renderSlide={(img, index) => (
                <div className="relative h-full sm:h-[240px] md:h-[600px] lg:h-[380px] xl:h-[400px] 2xl:h-[480px] flex items-center justify-center">
                  <Image
                    key={index}
                    src={`https://crmapi.armadacom.id/web/uploads/promo/${img.t_banner_image}`}
                    alt={`Slide ${index + 1}`}
                    width={480}
                    height={320}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
              )}
              className="rounded-xl text-center"
            />
          )}
          <div className="text-sm md:text-lg font-semibold text-center md:px-16">
            {banner_data.description}
          </div>
        </div>

        <div className="max-w-5xl 2xl:max-w-6xl w-full absolute bottom-5 left-[50%] -translate-x-[50%]">
          <HeroSlider
            slides={banner_data.brand}
            perView={10}
            spacing={10}
            mode="free"
            renderSlide={(img, index) => (
              <Image
                key={index}
                src={img}
                alt={`Slide ${index + 1}`}
                width={40}
                height={40}
                className="w-auto h-[20px] object-contain cursor-default"
                priority={index === 0}
              />
            )}
            sliderOptions={{
              renderMode: "performance",
              drag: false,
              created(s) {
                s.moveToIdx(5, true, animation);
              },
              updated(s) {
                s.moveToIdx(s.track.details.abs + 5, true, animation);
              },
              animationEnded(s) {
                s.moveToIdx(s.track.details.abs + 5, true, animation);
              },
            }}
          />
        </div>
      </>
    </Section>
  );
};

export default Banner;
