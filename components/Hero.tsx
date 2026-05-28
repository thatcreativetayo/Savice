"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section aria-label="Hero section" className="bg h-screen justify-center items-center flex relative w-full">
      <div className="flex absolute h-full pb-8 md:pb-16 z-10 justify-center items-center flex-col px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex mb-6 md:mb-10 text-dark w-fit pr-3 gap-2 items-center rounded-full py-1 px-2.5 bg-white shadow-xl border-4 border-dark/5"
        >
          <Image
            src="/ball.svg"
            alt="Logo"
            width={1000}
            height={1000}
            className="size-4"
          />
          <p className="text-sm md:text-base">Courts Available Now</p>
        </motion.div>
        
        <div className="flex flex-col">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl text-white text-center font-semibold"
          >
            Serve. Dominate. <br />
            <span className="text-accent">Repeat.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-full max-w-2xl mt-5 font-medium text-base md:text-lg text-white text-center px-4"
          >
            Built for players who take the game seriously. Book courts, find world class coaches, and track your performance — all in one place
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row font-medium justify-center mt-7 items-center gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-dark cursor-pointer py-2.5 px-6 border-[1.5px] border-accent rounded-full transition-all duration-300"
            >
              Book a Court
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-[1.5px] cursor-pointer border-white text-white py-2.5 px-6 rounded-full transition-all duration-300"
            >
              Explore Programmes
            </motion.button>
          </motion.div>
        </div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="flex absolute z-10 w-full backdrop-blur-lg bg-dark/15 gap-6 md:gap-12 lg:gap-24 p-4 justify-center items-center bottom-0 overflow-x-auto"
      >
        {[
          { value: "2,400+", label: "Members" },
          { value: "32", label: "Courts" },
          { value: "40+", label: "Coaches" },
          { value: "98%", label: "Satisfaction" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
            className="flex flex-col text-center gap-1 min-w-fit"
          >
            <h1 className="text-accent text-2xl md:text-[30px] font-medium">{stat.value}</h1>
            <p className="text-white text-sm md:text-base">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
