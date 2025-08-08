"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Section from "@/components/Section";
import HeroSlider from "@/components/HeroSlider";
import { testimonials_data } from "@/data/testimonials";
import Image from "next/image";
import Rating from "@/components/Rating";

type Review = {
  name: string;
  profileUrl: string | null;
  avatar: string | null;
  rating: number;
  date: string;
  text: string;
};

const Testimonial = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch(console.error);
  }, []);

  return (
    <Section
      id="testimonial"
      title={
        <div className="flex flex-col text-center mb-3 md:mb-0 -mt-12 2xl:mt-0">
          <div className="text-xl md:text-3xl/10 uppercase">
            {testimonials_data.title}
          </div>
          <div className="text-md/10 uppercase text-gray-400">
            <div>{testimonials_data.subtitle}</div>
          </div>
        </div>
      }
      classSection="min-h-auto bg-[#EFEFEF] mb-0 md:-mb-12 2xl:mb-0"
    >
      {reviews.length > 0 && (
        <HeroSlider
          slides={reviews}
          autoplay={{ delay: 4000, pauseOnHover: true }}
          perView={2}
          renderSlide={(review, index) => (
            <motion.div
              key={index}
              className="flex flex-col justify-between items-center relative group rounded-2xl bg-white mx-1 md:mx-3 md:mt-2 mb-2 md:mb-5 w-full p-4 shadow-md gap-3"
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <Image
                  src={
                    review.avatar || "/default-avatar.png" // fallback avatar
                  }
                  alt={review.name}
                  width={100}
                  height={100}
                  className="w-[100px] h-auto aspect-square rounded-full object-cover bg-white shadow-md"
                  priority={index === 0}
                />
                <div>
                  <div
                    className={`font-bold ${
                      review.name.length > 30
                        ? "text-xs sm:text-sm my-1"
                        : "text-md sm:text-lg"
                    }`}
                  >
                    {review.name}
                  </div>
                  <div className="text-xs text-gray-400">{review.date}</div>
                </div>
                <div className="text-xs sm:text-sm italic text-gray-600 line-clamp-4 flex flex-col flex-grow">
                  {review.text}
                </div>
              </div>
              <div>
                <Rating value={review.rating} size="text-sm" />
              </div>
            </motion.div>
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

export default Testimonial;
