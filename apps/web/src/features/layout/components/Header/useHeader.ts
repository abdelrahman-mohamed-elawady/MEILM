"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const announcements = [
  "WELCOME TO MEILM",
  "EXPLORE OUR CREATIVE WORLD",
  "BEAUTY IS THOUGHT MADE VISIBLE",
  "WHAT WE MAKE, MAKES US",
] as const;

const ANNOUNCEMENT_INTERVAL = 7000;
const ANNOUNCEMENT_VISIBLE_ON = ["/"];
const SCROLL_THRESHOLD = 0;

export function useHeader() {
  const pathname = usePathname();

  // ---- Announcement bar ----
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (announcements.length <= 1) return;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % announcements.length);
    }, ANNOUNCEMENT_INTERVAL);

    return () => clearInterval(id);
  }, []);

  const isAnnouncementVisible = ANNOUNCEMENT_VISIBLE_ON.includes(pathname);

  // ---- Menu ----
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // ---- Scroll ----
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ---- NavBar background ----
  const isHomePage = pathname === "/";
  const isWhite = !isHomePage || isScrolled || isOpen;

  return {
    announcements,
    activeIndex,
    isAnnouncementVisible,
    isOpen,
    toggleMenu,
    closeMenu,
    isWhite,
  };
}
