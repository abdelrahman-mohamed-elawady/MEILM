"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuLinks } from "./menu-links";

type Props = {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function Menu({ isOpen, onToggle, onClose }: Props) {
  const pathname = usePathname();

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="site-menu"
        className="relative flex items-center justify-center h-8 w-8 md:h-10 md:w-10"
      >
        <span
          className={`absolute bg-black/80 transition-transform duration-300 h-[0.6px] w-9 md:w-14 ${
            isOpen ? "rotate-45" : "-translate-y-[5px] md:-translate-y-[6.5px]"
          }`}
        />

        <span
          className={`absolute bg-black/80 transition-transform duration-300 h-[0.6px] w-9 md:w-14 ${
            isOpen ? "-rotate-45" : "translate-y-[5px] md:translate-y-[6.5px]"
          }`}
        />
      </button>
    </>
  );
}
