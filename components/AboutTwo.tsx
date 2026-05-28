"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutTwo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="min-h-screen md:h-[90vh] bg-dark relative flex justify-center overflow-hidden items-center w-full">
      <Image
        src="/tenniscourt.svg"
        alt="Logo"
        width={2000}
        height={2000}
        className="w-full h-full absolute inset-0 z-0 object-cover"
      />
      <div className="z-10 flex flex-col justify-center items-center p-6 md:p-10 w-full h-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex mb-10 text-dark w-fit pr-3 gap-2 items-center rounded-full py-1 px-2.5 bg-accent shadow-xl border-4 border-dark/5"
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
        
        <div className="flex flex-col lg:flex-row pb-10 md:pb-26 px-4 md:px-10 w-full h-full gap-8 lg:gap-0">
          <div className="w-full lg:w-1/2 h-full flex flex-col gap-6">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-medium text-white text-4xl md:text-6xl leading-tight md:leading-18"
            >
              The <span className="text-accent">Game</span> <br /> Deserves{" "}
              <span className="text-accent">Better.</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white font-medium text-base md:text-xl lg:pr-20"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit velit
              laborum amet voluptate autem reiciendis aspernatur. Quo obcaecati
              harum voluptate, qui explicabo rem, optio dolores minus delectus
              eum odio ullam?
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row font-medium justify-center lg:justify-start w-full lg:w-fit items-center gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent w-full sm:w-auto text-dark cursor-pointer py-2.5 px-5 border-[1.5px] border-accent rounded-full transition-all duration-300"
              >
                Book a Court
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-[1.5px] w-full sm:w-auto cursor-pointer border-white text-white py-2.5 px-5 rounded-full transition-all duration-300"
              >
                Explore Programmes
              </motion.button>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-1/2 lg:pl-30 h-64 md:h-96 lg:h-full"
          >
            <Image
              src="/about3.png"
              alt="Logo"
              width={2000}
              height={2000}
              className="w-full object-cover rounded-3xl h-full"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
