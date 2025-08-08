"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { software_data } from "@/data";
import Button from "@/components/Button";
import Section from "@/components/Section";
import HeroSlider from "@/components/HeroSlider";
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ModalSoftware from "@/components/ModalSoftware";
import { useIsTouchDevice } from "@/hooks/useIsTouchDevice";
import { ActiveProduct } from "@/app/api/software/route";

const Software = () => {
  const isTouch = useIsTouchDevice();
  const [openDetail, setOpenDetail] = useState(false);
  const [data, setData] = useState<ActiveProduct[] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ActiveProduct | null>(
    null
  );

  useEffect(() => {
    fetch("/api/software")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch(console.error);
  }, []);

  return (
    <Section
      id="software"
      title={
        <div className="flex flex-col text-center mb-3 md:mb-0 -mt-12 2xl:mt-0">
          <div className="text-xl md:text-3xl/10 uppercase">
            {software_data.title}
          </div>
          <div className="relative text-md/10 capitalize text-gray-400">
            {software_data.subtitle}
          </div>
        </div>
      }
      action={
        <Button
          endIcon={
            <FontAwesomeIcon
              icon={software_data.contact.icon}
              className="text-2xl"
            />
          }
          className="shadow-lg bg-primary text-white hover:bg-primary/80"
          label={software_data.contact.text}
          href={software_data.contact.to}
        />
      }
      classSection="min-h-auto bg-[#EFEFEF]"
      classAction={"-mb-12 2xl:mb-0"}
    >
      <HeroSlider
        slides={data}
        autoplay={{ delay: 4000, pauseOnHover: true }}
        perView={2}
        renderSlide={(e, index) => (
          <motion.div
            key={index}
            className="flex flex-col relative group bg-white shadow-[0_8px_15px_rgba(0,0,0,0.09)] md:mx-3 md:mt-2 md:mb-5 w-full p-2"
            whileHover="hover"
            initial="rest"
            animate="rest"
            onClick={() => {
              if (isTouch) {
                setSelectedProduct(e);
                setOpenDetail(true);
              }
            }}
          >
            <div className="w-full h-auto flex flex-col items-center justify-center">
              <Image
                key={index}
                src={`https://crmapi.armadacom.id/web/uploads/products/${e.t_products_image}`}
                alt={`Slide ${index + 1}`}
                width={480}
                height={320}
                className="w-full h-auto object-contain"
                priority={index === 0}
              />
              <div className="flex flex-col gap-3 w-full">
                <div className="text-sm lg:text-lg font-bold truncate text-gray-500">
                  {e.t_products_nama}
                </div>
                <Button
                  label="Lihat Detail"
                  className="bg-primary h-auto text-xs text-nowrap block xl:hidden w-full rounded-none"
                  onClick={() => {
                    setSelectedProduct(e);
                    setOpenDetail(true);
                  }}
                />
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
                  label={`Lihat Detail`}
                  className="rounded-none bg-transparent text-white hover:bg-gray-500 h-auto border"
                  onClick={() => {
                    setSelectedProduct(e);
                    setOpenDetail(true);
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
        className="text-center"
        breakpoints={{
          "(min-width: 640px)": {
            slides: { perView: 3 },
          },
        }}
      />
      <ModalSoftware
        open={openDetail}
        setOpen={setOpenDetail}
        data={selectedProduct || null}
      />
    </Section>
  );
};

export default Software;
