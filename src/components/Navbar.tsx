"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStore } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useIsTouchDevice } from "@/hooks/useIsTouchDevice";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Store", href: "#store" },
  { label: "Servis", href: "#servis" },
  { label: "Software", href: "#software" },
  { label: "Damkar", href: "#damkar" },
  { label: "Footer", href: "#footer" },
];

export default function Navbar() {
  const lastScrollY = useRef<number>(0);
  const manualScrollRef = useRef(false);
  const [active, setActive] = useState("/");
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isHoveringNav = useRef(false);
  const leaveTimeout = useRef<NodeJS.Timeout | null>(null);
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href));
    if (!sections.length) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (manualScrollRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = `#${visible[0].target.id}`;
          setActive(id);
        }
      },
      {
        rootMargin: "0px 0px -50% 0px",
        threshold: 0.2,
      }
    );

    sections.forEach((section) => {
      if (section) observerRef.current?.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observerRef.current?.unobserve(section);
      });
    };
  }, []);

  // Nav click handler
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();

    const target = document.querySelector(href);
    if (target) {
      manualScrollRef.current = true;
      setActive(href);

      target.scrollIntoView({ behavior: "smooth" });

      // Reset flag setelah scroll selesai
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        manualScrollRef.current = false;
      }, 500); // asumsi scroll selesai dalam 1 detik
    }
  };

  useEffect(() => {
    setScrolled(window.scrollY > 0);
    const handleScroll = () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

      const currentScroll = window.scrollY;
      setScrolled(window.scrollY > 0);
      // Selalu tampilkan saat di paling atas
      if (currentScroll === 0) {
        setVisible(true);
        return;
      }

      // Munculkan navbar saat scroll
      if (currentScroll !== lastScrollY.current) {
        setVisible(true);
      }

      lastScrollY.current = currentScroll;

      // Sembunyikan setelah 2 detik tidak scroll
      // if (!mobileOpen) {
      scrollTimeout.current = setTimeout(() => {
        if (currentScroll === 0) return; // jangan sembunyikan kalau di atas halaman

        if (isTouch) {
          if (!mobileOpen) {
            setVisible(false); // mobile sembunyi kalau menu tertutup
          }
        } else {
          if (!isHoveringNav.current) {
            setVisible(false); // desktop sembunyi hanya kalau tidak hover
          }
        }
      }, 1000);
      // }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen, isTouch]);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: visible || mobileOpen ? 0 : -100 }}
      transition={{ duration: 0.1 }}
      className={`w-full flex justify-center z-50 transition-all duration-300 fixed top-4 px-4 md:px-6 select-none ${
        scrolled ? "scale-98" : "scale-100"
      }`}
    >
      <nav
        onMouseEnter={() => {
          isHoveringNav.current = true;
          if (leaveTimeout.current) clearTimeout(leaveTimeout.current);
          setVisible(true); // langsung muncul kalau hover
        }}
        onMouseLeave={() => {
          isHoveringNav.current = false;
          if (window.scrollY > 0) {
            leaveTimeout.current = setTimeout(() => {
              setVisible(false);
            }, 1000);
          }
        }}
        className={`flex items-center gap-6 max-w-5xl 2xl:max-w-6xl w-full`}
      >
        {/* ps-6 pe-3 py-3 */}
        <div
          className={`relative flex items-center justify-between gap-6 w-full h-full transition-all justify
          ${
            scrolled && !mobileOpen
              ? "bg-white shadow-[0_3px_17px_-5px_rgba(0,0,0,0.25)] rounded-full duration-300"
              : mobileOpen
              ? "bg-white shadow-[0_3px_17px_-5px_rgba(0,0,0,0.25)] rounded-t-4xl duration-0"
              : ""
          }
        `}
        >
          {/* Store Link */}
          <a
            href="https://store.armadacom.id"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Armada Store"
            className={`flex md:hidden md:ml-auto h-full aspect-square items-center justify-center bg-primary text-white rounded-full p-3 hover:bg-sky-600 transition-colors cursor-pointer border-2 z-50 ${
              !scrolled &&
              !mobileOpen &&
              "shadow-[0_0px_6px_-3px_rgba(0,0,0,1)]"
            }`}
          >
            <FontAwesomeIcon icon={faStore} className="text-xl" />
          </a>
          {/* logo Armada */}
          <Link
            href="/"
            aria-label="Armada Home"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              setTimeout(() => {
                manualScrollRef.current = true;
                window.scrollTo({ top: 0, behavior: "smooth" });

                if (timeoutRef.current) clearTimeout(timeoutRef.current);
                timeoutRef.current = setTimeout(() => {
                  manualScrollRef.current = false;
                  setActive("/");
                }, 500); // sesuaikan durasi scroll
              }, 300);
            }}
          >
            <div className="flex items-center md:ml-6">
              <Image
                src="/logo.svg"
                alt="Armada Logo"
                width={100}
                height={50}
                className="object-contain w-auto h-auto"
                priority
              />
            </div>
          </Link>

          {/* Nav Items Desktop */}
          <div className="hidden md:flex mr-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative z-10 text-sm font-semibold py-1 px-5 -my-2 rounded-full transition-colors duration-300 ${
                  active === item.href
                    ? "text-primary"
                    : "text-primary/60 hover:text-primary/80"
                } ${
                  (item.href === "#home" || item.href === "#footer") && "hidden"
                }`}
              >
                {item.label}
                {active === item.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            ))}
          </div>
          {/* Burger Mobile */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 z-50 relative h-full aspect-square flex flex-col items-center justify-center bg-primary text-white rounded-full hover:bg-sky-600 transition-colors  border-2 ${
              !scrolled &&
              !mobileOpen &&
              "shadow-[0_0px_6px_-3px_rgba(0,0,0,1)]"
            }`}
            aria-label="Toggle Navigation"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 my-1 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>

          {/* Nav Item Mobile */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden absolute top-[99%] left-0 w-full bg-white border-gray-200 shadow-md z-40 rounded-b-2xl pb-2"
              >
                <div className="flex flex-col px-4 py-2 space-y-2">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileOpen(false);
                        setTimeout(() => {
                          handleNavClick(e, item.href);
                        }, 300);
                      }}
                      className={`block px-4 py-2 rounded-md text-base font-medium transition-colors text-center ${
                        active === item.href
                          ? "text-primary bg-primary/10"
                          : "text-gray-700 hover:bg-gray-100"
                      }   ${
                        (item.href === "#home" || item.href === "#footer") &&
                        "hidden"
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        {/* Store Link */}
        <a
          href="https://store.armadacom.id"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Armada Store"
          className={`hidden md:flex ml-auto h-full aspect-square items-center justify-center bg-primary text-white rounded-full p-3 hover:bg-sky-600 transition-colors cursor-pointer ${
            scrolled ? "shadow-[0_2px_4px_rgba(0,0,0,0.5)]" : ""
          }`}
        >
          <FontAwesomeIcon icon={faStore} className="text-xl" />
        </a>
      </nav>
    </motion.header>
  );
}
