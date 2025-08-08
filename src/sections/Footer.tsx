"use client";

import { FooterItem } from "@/app/api/footer/route";
import Section from "@/components/Section";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const Footer = () => {
  const [data, setData] = useState<FooterItem | null>(null);

  useEffect(() => {
    fetch("/api/footer")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch(console.error);
  }, []);

  const footer_data = [
    {
      id: 1,
      title: "Wonosobo, Jawa Tengah 56311",
      subtitle: [
        {
          name:
            data?.ALAMAT_WEBSITE ||
            "10A Kerkop, Jl. Girimargo, Kliwonan, Wonosobo Barat",
          icon: null,
          url: null,
        },
      ],
    },
    {
      id: 2,
      title: "Kontak",
      subtitle: [
        {
          name: `+${data?.TELP_WEBSITE}` || "+62 85842027019",
          icon: null,
          url: `https://wa.me/${data?.TELP_WEBSITE || "6285842027019"}`,
        },
        {
          name: data?.EMAIL_WEBSITE || "armadacom.wsb@gmail.com",
          icon: null,
          url: `mailto:${data?.EMAIL_WEBSITE || "armadacom.wsb@gmail.com"}`,
        },
      ],
    },
    {
      id: 3,
      title: "Waktu Operasional",
      subtitle: [
        { name: "08:00 - 12:00", icon: null, url: null },
        { name: "12:30 - 16:30", icon: null, url: null },
      ],
    },
    {
      id: 4,
      title: "Marketplace",
      subtitle: data?.LAPAK_WEBSITE?.map((item) => ({
        name: item.name,
        icon: item.icon,
        url: item.url,
      })) || [
        {
          name: "Shopee",
          icon: "shopee.svg",
          url: "https://shopee.co.id/armadacom.id",
        },
        {
          name: "Tokopedia",
          icon: "tokopedia.svg",
          url: "https://www.tokopedia.com/armadacomputer",
        },
      ],
    },
  ];

  return (
    <Section id="footer" classSection="bg-primary relative min-h-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-white ">
        <div className="flex rounded-2xl h-[260px] sm:h-full shadow-xl bg-white overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.293000666132!2d112.6060791750035!3d-7.208144092782056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7aa1aaad2dd44d%3A0x6a66eadf4d7bc6e0!2sArmada%20Computer!5e0!3m2!1sid!2sid!4v1691179193346!5m2!1sid!2sid"
            className="w-full h-full border-0"
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="flex flex-col gap-5">
          {footer_data.map((section, sectionIndex) => (
            <div
              key={sectionIndex}
              className="flex flex-col gap-3 items-center justify-between md:items-start"
            >
              <div className="font-bold">{section.title}</div>

              <div
                className={`flex gap-x-3 justify-center sm:justify-start text-sm text-center md:text-start ${
                  sectionIndex === 1 || sectionIndex === 3
                    ? "flex-wrap"
                    : sectionIndex === 2
                    ? "flex-row sm:flex-col"
                    : "flex-col"
                }`}
              >
                {section.subtitle.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className={`flex items-center gap-2 justify-center md:justify-start`}
                  >
                    {item.icon && (
                      <Image
                        src={`https://crmapi.armadacom.id/web/uploads/icon/marketplace/${item.icon}`}
                        alt={`icon ${item.name}`}
                        width={24}
                        height={24}
                        className="aspect-square rounded-md"
                      />
                    )}

                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <span>{item.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-xs text-center w-full col-span-1 sm:col-span-2 absolute bottom-0 left-1/2 -translate-x-1/2">
          Armada Computer © {new Date().getFullYear()} All Rights Reserved
        </div>
      </div>
    </Section>
  );
};

export default Footer;
