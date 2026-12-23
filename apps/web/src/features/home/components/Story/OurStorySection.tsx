import Image from "next/image";

export function OurStorySection() {
  return (
    <section id="our-story" className="bg-white px-10 py-20  md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        {/* Image */}
        <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden">
          <Image
            src="/images/our-story.jpg"
            alt="MEILM Brand Philosophy"
            fill
            priority={false}
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover bg-neutral-100"
          />
        </div>

        {/* Content */}
        <div className="mx-auto mt-9 max-w-2xl text-center md:mt-14">
          <h2 className=" text-[20px] font-light tracking-[1px] text-neutral-900 sm:text-4xl md:text-5xl">
            Made to Matter
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[13px] font-light leading-7 text-neutral-600 sm:text-sm md:mt-7 md:text-base md:leading-8">
            Not more but better We believe meaningful design comes from clarity
            intention and simplicity
          </p>
        </div>
      </div>
    </section>
  );
}
