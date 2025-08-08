"use client";

import Image from "next/image";
import { store_data } from "@/data";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import Section from "@/components/Section";
import { Promo } from "@/app/api/store/route";
import HeroSlider from "@/components/HeroSlider";
import React, { useEffect, useState } from "react";
import { formatRupiah } from "@/utils/formatRupiah";
import { useIsTouchDevice } from "@/hooks/useIsTouchDevice";

const Store = () => {
  const isTouch = useIsTouchDevice();
  const [data, setData] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/store")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section
      id="store"
      title={
        <div className="flex flex-col text-center mb-3 md:mb-0 -mt-12 2xl:mt-0">
          <div className="text-xl md:text-3xl/10 uppercase">
            {store_data.title}
          </div>
          <div className="relative text-md/10 uppercase text-gray-400">
            <div>{store_data.subtitle}</div>
            <a
              href={store_data.link.to}
              target="_blank"
              className="absolute right-5 top-0 hidden md:block hover:text-primary transition-colors duration-300 ease-in-out"
            >
              {store_data.link.text}
            </a>
          </div>
        </div>
      }
      action={
        <Button
          label={store_data.link.text}
          href={store_data.link.to}
          target="_blank"
          className="bg-grey-300 hover:bg-grey-300/80 text-primary font-bold h-auto text-xs text-nowrap w-full"
        />
      }
      classSection="min-h-auto bg-[#EFEFEF] mb-0 md:-mb-12 2xl:mb-0"
      classAction="block md:hidden text-center -mb-12 2xl:mb-0"
    >
      {loading ? (
        <div className="h-full flex items-center justify-center">
          <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500"></span>
        </div>
      ) : (
        <HeroSlider
          slides={data}
          autoplay={{ delay: 4000, pauseOnHover: true }}
          perView={2}
          renderSlide={(e, index) => (
            <div key={index} className="flex flex-col md:px-3 gap-3 w-full">
              <div className="relative bg-white shadow-[0_8px_15px_rgba(0,0,0,0.09)] rounded-2xl p-3">
                {/* Wrapper hover */}
                <motion.div
                  className="relative overflow-hidden rounded-xl group"
                  initial="rest"
                  animate={isTouch ? "mobile" : "rest"}
                  whileHover={isTouch ? undefined : "hover"}
                >
                  {/* Gambar */}
                  <motion.div
                    variants={{
                      rest: { scale: 1.5 },
                      hover: { scale: 1 },
                      mobile: { scale: 1 },
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-full h-[200px] sm:h-[240px] md:h-[300px] lg:h-[380px] xl:h-[370px] 2xl:h-[370px] flex items-center justify-center"
                  >
                    <Image
                      src={`https://crmapi.armadacom.id/uploads/products/${e.productimages[0].image}`}
                      alt={`Slide ${index + 1}`}
                      width={480}
                      height={320}
                      className="w-full h-full object-contain"
                      priority={index === 0}
                    />
                  </motion.div>

                  {/* Tombol */}
                  <motion.div
                    variants={{
                      rest: { opacity: 0, y: 20 },
                      hover: { opacity: 1, y: 0 },
                      mobile: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute bottom-0 md:bottom-2 left-1/2 -translate-x-1/2"
                  >
                    <Button
                      label="BUY NOW"
                      className="bg-primary h-auto text-xs text-nowrap"
                      target="_blank"
                      href={`https://store.armadacom.id/#/products/frontend/${e.id}`}
                    />
                  </motion.div>
                </motion.div>
              </div>
              <div className="mx-3">
                <div className="text-sm lg:text-lg font-bold truncate text-gray-500">
                  {e.name}
                </div>
                {e.ispromo == "T" ? (
                  <>
                    <div className="text-xs lg:text-lg font-bold text-red-500">
                      {formatRupiah(e.price_normal)}
                    </div>
                    <div className="text-[8px] lg:text-xs font-light line-through text-gray-400">
                      {formatRupiah(e.price_promo)}
                    </div>
                  </>
                ) : (
                  <div className="text-xs lg:text-lg font-light">
                    {formatRupiah(e.price_normal)}
                  </div>
                )}
              </div>
            </div>
          )}
          className="text-center"
          breakpoints={{
            "(min-width: 640px)": {
              slides: { perView: 3 },
            },
          }}
        />
      )}
    </Section>
  );
};

export default Store;
