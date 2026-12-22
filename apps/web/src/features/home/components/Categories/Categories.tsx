"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { categories } from "./categories.config";
import CategoryCard from "./CategoryCard";

export default function CategoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const scroll = (direction: "left" | "right") => {
    setCurrentIndex((prev) => {
      if (direction === "left") {
        return Math.max(prev - 1, 0);
      }

      return Math.min(prev + 1, categories.length - 1);
    });
  };

  return (
    <section id="categories" className="w-full px-4 py-15  md:px-20 md:py-40 ">
      <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-3  md:gap-8">
        {/* Section Information */}
        <div className="flex min-w-0 flex-col gap-2 md:gap-10">
          <div>
            <h2 className="text-[16px] font-light leading-tight tracking-tight text-black md:text-[60px] md:leading-snug">
              {categories[currentIndex]?.name}
            </h2>

            <p className="mt-4 max-w-[320px] text-[11px] font-light leading-relaxed text-neutral-600  md:mt-6 md:text-[26px]">
              {categories[currentIndex]?.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center gap-5 md:mt-12 md:gap-10">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={currentIndex === 0}
              aria-label="Previous category"
              className="text-black transition-opacity hover:opacity-50 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="size-5 md:size-10" strokeWidth={1} />
            </button>

            <span
              className="text-xs font-light tabular-nums text-black/50 md:text-[16px]"
              aria-live="polite"
            >
              {categories.length > 0 ? currentIndex + 1 : 0}
              {" / "}
              {categories.length}
            </span>

            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={currentIndex >= categories.length - 1}
              aria-label="Next category"
              className="text-black transition-opacity hover:opacity-50 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="size-5 md:size-10" strokeWidth={1} />
            </button>
          </div>
        </div>

        {/* Categories Slider */}
        <div className="flex min-w-0 justify-end overflow-hidden">
          {categories[currentIndex] && (
            <div className="w-full min-w-0 max-w-[500px]">
              <CategoryCard category={categories[currentIndex]} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
