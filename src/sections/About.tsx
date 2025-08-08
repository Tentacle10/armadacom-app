"use client";

import React from "react";
import Image from "next/image";
import { about_data } from "@/data";
import Button from "@/components/Button";
import Section from "@/components/Section";

const About = () => {
  return (
    <Section id="about" classSection="bg-primary relative min-h-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-white -mb-12 sm:mb-0">
        <div className="flex flex-col md:hidden text-center -mt-12">
          <div className="text-3xl/10 uppercase">{about_data.title}</div>
          <div className="text-md/10 uppercase text-red-500">
            {about_data.subtitle}
          </div>
        </div>
        <div className="flex rounded-2xl h-[350px] sm:h-[330px] xl:h-[440px] shadow-xl">
          <Image
            src={about_data.image}
            alt="banner1"
            width={300}
            height={300}
            className="aspect-square w-full h-full rounded-2xl"
            priority
          />
        </div>
        <div className="flex flex-col justify-between gap-5 items-center md:items-start">
          <div className="hidden md:flex flex-col">
            <div className="uppercase text-lg/8 md:text-3xl/10 ">
              {about_data.title}
            </div>
            <div className="uppercase text-sm/8 md:text-md/10 text-red-500">
              {about_data.subtitle}
            </div>
          </div>
          <div className="text-sm/6 sm:text-md/7 xl:text-lg/9 text-center md:text-left font-light">
            {about_data.description}
          </div>
          <div className="flex">
            <Button
              className="shadow-lg text-primary bg-white hover:bg-white/80"
              label={"Learn More"}
              onClick={() => {
                document
                  .getElementById("division")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
