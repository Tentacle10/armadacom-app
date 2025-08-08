"use client";

import React from "react";
import { servis_data } from "@/data";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import Section from "@/components/Section";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Services = () => {
  return (
    <Section
      id="servis"
      title={
        <div className="flex flex-col text-center mb-3 md:mb-0 -mt-12 2xl:mt-0">
          <div className="text-xl md:text-3xl/10 uppercase">
            {servis_data.title}
          </div>
          <div className="relative text-md/10 capitalize text-gray-400">
            {servis_data.subtitle}
          </div>
        </div>
      }
      action={
        <Button
          endIcon={
            <FontAwesomeIcon
              icon={servis_data.contact.icon}
              className="text-2xl"
            />
          }
          className="shadow-lg bg-primary text-white hover:bg-primary/80"
          label={servis_data.contact.text}
          href={servis_data.contact.to}
          target="_blank"
        />
      }
      classSection="min-h-auto"
      classAction={"-mb-12 2xl:mb-0"}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-6">
        {servis_data.items.map((e, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 8px 20px rgba(0,0,0,0.1)",
            }}
            className="flex flex-col items-center text-center rounded-2xl border border-gray-200 gap-3 px-5 py-10 bg-white"
          >
            <FontAwesomeIcon
              icon={e.icon}
              className="text-4xl md:text-6xl text-primary"
            />
            <div className="text-gray-500">{e.title}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Services;
