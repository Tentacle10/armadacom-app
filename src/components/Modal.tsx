"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect } from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: "sm" | "md" | "lg";
};

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  size = "md",
}: ModalProps) {
  const sizeClass =
    size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-4xl" : "max-w-lg";

  // Lock scroll di body & html
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.height = "100%";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.height = "";
    }
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Tombol back browser
  useEffect(() => {
    if (!isOpen) return;
    window.history.pushState({ modal: true }, "");
    const handlePopState = () => onClose();
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      if (window.history.state?.modal) window.history.back();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0, backdropFilter: "blur(8px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(8px)" }}
            transition={{
              opacity: { duration: 0.25, ease: "easeOut" },
              backdropFilter: { duration: 0 },
            }}
            className="fixed inset-0 bg-black/50 z-60 pointer-events-auto"
            onClick={onClose}
          />

          {/* Scrollable fullscreen modal */}
          <div
            className="fixed inset-0 z-70 overflow-y-auto px-4 py-8" // scroll di wrapper ini
            onClick={onClose}
          >
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.25 }}
              className={`relative bg-white rounded-lg shadow-lg w-full ${sizeClass} mx-auto pointer-events-auto`}
              onClick={(e) => e.stopPropagation()} // cegah close saat klik isi modal
            >
              {/* Header */}
              {title ? (
                <div className="flex justify-between items-center border-b border-gray-200 px-4 py-3">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {title}
                  </h2>
                  <button
                    onClick={onClose}
                    className="text-gray-700 hover:text-gray-700 transition"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={onClose}
                  className="absolute right-1 top-1 px-2.5 py-1 text-2xl font-bold bg-red-500 text-gray-100 hover:bg-red-300 transition rounded-tr-lg rounded-bl-lg shadow-2xl"
                >
                  ✕
                </button>
              )}
              {/* Body */}
              <div className="p-6">{children}</div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
