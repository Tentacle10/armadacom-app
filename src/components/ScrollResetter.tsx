"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollResetter() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Reset scroll ke atas setiap kali pathname berubah (opsional)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
