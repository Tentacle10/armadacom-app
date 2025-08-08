import React from "react";
import Image from "next/image";
import { damkar_data } from "@/data";
import Button from "@/components/Button";
import Section from "@/components/Section";

const Damkar = () => {
  return (
    <Section
      id="damkar"
      title={
        <div className="flex flex-col text-center mb-3 md:mb-0 -mt-12 2xl:mt-0">
          <div className="text-xl md:text-3xl/10">{damkar_data.title}</div>
          <div className="relative text-md/10 capitalize text-gray-400">
            {damkar_data.subtitle}
          </div>
        </div>
      }
      action={
        <Button
          className="shadow-lg bg-primary text-white hover:bg-primary/80"
          label={damkar_data.contact.text}
          href={damkar_data.contact.to}
        />
      }
      classSection="min-h-auto"
      classAction={"-mb-12 2xl:mb-0"}
    >
      <div className="flex rounded-2xl h-[400px] sm:h-[330px] xl:h-[400px]">
        <Image
          src={"/img/damkar.png"}
          alt={`DamkarImg`}
          width={480}
          height={200}
          className="w-full h-auto object-contain"
          priority
        />
      </div>
    </Section>
  );
};

export default Damkar;
