"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { twMerge } from "tailwind-merge";

type Props = {
  id?: string;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
  classSection?: string;
  classTitle?: string;
  classAction?: string;
  action?: ReactNode;
};

export default function Section({
  id,
  title,
  children,
  className,
  classSection,
  classTitle,
  classAction,
  action,
}: Props) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id={id}
      ref={ref}
      className={twMerge(
        "px-6 py-20 flex flex-col justify-center items-center bg-white min-h-screen select-none",
        classSection
      )}
    >
      <div
        className={twMerge(
          "max-w-5xl w-full h-full flex flex-col flex-grow gap-1 md:gap-3",
          className
        )}
      >
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={classTitle}
          >
            {title}
          </motion.div>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            // className="text-center"
          >
            {children}
          </motion.div>
        )}
        {action && (
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={twMerge("flex justify-center mt-4", classAction)}
          >
            {action}
          </motion.div>
        )}
      </div>
    </section>
  );
}
