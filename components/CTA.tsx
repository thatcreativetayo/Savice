"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="h-screen md:h-[75vh] relative w-full flex justify-center items-center">
      <Image
        src="/cta.png"
        alt="Logo"
        width={1000}
        height={1000}
        className="z-0 absolute w-full h-full object-cover"
      />
      <div className="absolute z-10 h-1/2 top-0 bg-gradient-to-b from-[#F1F1F1] w-full to-transparent"></div>
      
      <div className="flex absolute justify-center items-center z-20 flex-col px-4">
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
          <p>Your Court awaits</p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl text-center text-dark font-medium"
        >
          Your Court is Waiting
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base md:text-lg text-center mt-5 font-medium text-dark"
        >
          From first serve to final point <br /> your tennis journey starts here.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row font-medium justify-center mt-7 items-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent text-dark cursor-pointer py-2.5 px-5 border-[1.5px] border-accent rounded-full transition-all duration-300"
          >
            Book a Court
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-[1.5px] cursor-pointer border-dark text-dark py-2.5 px-5 rounded-full transition-all duration-300"
          >
            Explore Programmes
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
