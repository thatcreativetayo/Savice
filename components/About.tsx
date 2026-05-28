"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} aria-labelledby="about-heading" className="min-h-screen bg-[#F1F1F1] p-6 md:p-16 lg:px-32 flex flex-col justify-center items-center relative w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex mb-10 text-dark w-fit pr-3 gap-2 items-center rounded-full py-1 px-2.5 bg-white shadow-xl shadow-dark/3 border-4 border-dark/5"
      >
        <Image
          src="/ball.svg"
          alt="Logo"
          width={1000}
          height={1000}
          className="size-4"
        />
        <p>About Us</p>
      </motion.div>
      
      <motion.h2
        id="about-heading"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-[#999] text-center text-3xl md:text-5xl lg:text-[60px] leading-tight md:leading-19 font-medium px-4"
      >
        We believe tennis is more than a{" "}
        <span className="text-dark">sport.</span> It&apos;s a{" "}
        <span className="text-dark">
          discipline, a culture, a way of life.
        </span>{" "}
        <br className="hidden md:block" />
        From your first <span className="text-dark">lesson</span> to your{" "}
        <span className="text-dark">biggest match,</span>
        <span className="text-dark"> Savice</span> is the platform behind{" "}
        <span className="text-dark">your game.</span>
      </motion.h2>
      
      <div className="flex flex-col md:flex-row w-full gap-6 md:gap-12 mt-10">
        {[
          { img: "/about1.png", title: "Fresh Courts.", subtitle: "Every Session." },
          { img: "/about3.png", title: "Every Shot", subtitle: "Counts." },
          { img: "/about2.png", title: "Your Serve.", subtitle: "Your Moment." },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="w-full md:w-1/3 h-80 md:h-110 relative rounded-3xl overflow-hidden cursor-pointer"
          >
            <Image
              src={item.img}
              alt="Logo"
              width={1000}
              height={1000}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h1 className="absolute bottom-0 p-6 left-0 font-medium text-white text-xl md:text-2xl">
              {item.title} <br /> {item.subtitle}
            </h1>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
