"use client";

import React from "react";
import Image from "next/image";
import { devisi_data } from "@/data";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import Section from "@/components/Section";

const Division = () => {
  return (
    <Section
      id="division"
      title={
        <div className="flex flex-col md:flex-row md:items-end justify-between text-center mb-3 md:mb-0 -mt-12 md:mt-0">
          <div className="text-3xl/10 uppercase">{devisi_data.title}</div>
          <div className="text-md/10 uppercase text-gray-400">
            {devisi_data.subtitle}
          </div>
        </div>
      }
      classSection="min-h-auto"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {devisi_data.items.map((e, index) => (
          <motion.div
            key={index}
            className="flex flex-col relative group shadow-[0_8px_15px_rgba(0,0,0,0.09)] overflow-hidden"
            whileHover={e.url ? "hover" : undefined}
            initial="rest"
            animate="rest"
          >
            <div>
              <Image
                src={e.img}
                alt={e.title}
                width={300}
                height={300}
                className="w-full h-[200px] sm:h-[250px] xl:h-[280px] object-cover"
                priority
              />
            </div>
            <div className="block xl:hidden">
              <Button
                href={e.url}
                target="_blank"
                label={`Visit ${e.title}`}
                className="rounded-none w-full"
              />
            </div>
            <div className="flex flex-col p-4 gap-2">
              <div className="hidden xl:block text-center text-xl/5">
                {e.title}
              </div>
              <div className="text-center text-md/4 text-gray-500">
                {e.subtitle}
              </div>
              <div className="text-sm text-gray-400 text-center">
                {e.descriptions}
              </div>
            </div>
            {/* Overlay Hover (desktop only) */}
            <motion.div
              variants={{
                rest: { opacity: 0 },
                hover: { opacity: 1, transition: { duration: 0.3 } },
              }}
              className="hidden xl:flex flex-col gap-3 absolute inset-0 items-center justify-center bg-black/50 backdrop-blur-sm"
            >
              <motion.div
                variants={{
                  rest: { y: 20, opacity: 0 },
                  hover: {
                    y: 0,
                    opacity: 1,
                    transition: { duration: 0.3, delay: 0.1 },
                  },
                }}
              >
                <Button
                  href={e.url}
                  target="_blank"
                  label={`Visit ${e.title}`}
                  className="rounded-none bg-transparent text-white hover:bg-gray-500 h-auto border"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Division;
