"use client";

import Navbar from "@/components/Navbar";
import About from "@/sections/About";
import Banner from "@/sections/Banner";
import Damkar from "@/sections/Damkar";
import Division from "@/sections/Division";
import Footer from "@/sections/Footer";
import Services from "@/sections/Services";
import Software from "@/sections/Software";
import Store from "@/sections/Store";
import Testimonial from "@/sections/Testimonial";

// import BannerHero from "@/sections/BannerHero";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      <Navbar />
      <Banner />
      <About />
      <Division />
      <Store />
      <Services />
      <Software />
      <Damkar />
      <Testimonial />
      <Footer />
    </main>
  );
}
