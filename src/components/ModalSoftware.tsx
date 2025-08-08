import React from "react";
import Modal from "./Modal";
import Image from "next/image";
import { motion } from "framer-motion";
import { ActiveProduct } from "@/sections/Software";
import Button from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { software_data } from "@/data";

interface ModalSoftwareProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  data: ActiveProduct | null; // nanti bisa diganti tipe yang lebih spesifik
}

const ModalSoftware: React.FC<ModalSoftwareProps> = ({
  open,
  setOpen,
  data,
}) => {
  return (
    <Modal
      isOpen={open}
      onClose={() => {
        setOpen(false);
      }}
      size="sm"
    >
      <Image
        src={`https://crmapi.armadacom.id/web/uploads/products/${data?.t_products_image}`}
        alt={`Slide`}
        width={480}
        height={320}
        className="w-full h-[150px] object-contain"
        priority
      />
      <div className="flex flex-col gap-3 items-center pb-0.5">
        <div className="text-xl font-bold text-gray-500 py-2 px-4 shadow-[inset_3px_-60px_40px_-87px_rgba(102,102,102,0.75)]">
          {data?.t_products_nama}
        </div>
        <div className="text-sm text-gray-400 text-center">
          {data?.t_products_desc}
        </div>
        <div className="flex flex-col gap-2 w-full">
          {data?.t_products_feature?.split("\r\n").map((line, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-200 rounded-md ps-5 py-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.15, // delay bertahap
                ease: "easeOut",
              }}
            >
              {line}
            </motion.div>
          ))}
        </div>
        <Button
          endIcon={
            <FontAwesomeIcon
              icon={software_data.contact.icon}
              className="text-2xl"
            />
          }
          className="shadow-lg bg-primary text-white hover:bg-primary/80 rounded-md w-full"
          label={"Berlangganan / Beli"}
          href={software_data.contact.to}
        />
      </div>
    </Modal>
  );
};

export default ModalSoftware;
