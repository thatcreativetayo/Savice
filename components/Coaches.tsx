"use client";

import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Sport, TennisBallFreeIcons, TennisRacketFreeIcons } from "@hugeicons/core-free-icons";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Coaches() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const coaches = [
    { img: "/coach1.png", name: "Marco Bellini.", role: "Serve & Technique", subtitle: "Coach." },
    { img: "/offer2.jpg", name: "Sarah Chen.", role: "Strategy & Mental", subtitle: "Coach." },
    { img: "/coach3.png", name: "Alex Rivera.", role: "Fitness & Agility", subtitle: "Coach." },
  ];

  return (
    <div ref={ref} className="min-h-screen bg-[#F1F1F1] p-6 md:p-16 lg:p-32 relative flex flex-col justify-center items-center w-full">
      <div className="flex w-full flex-col lg:flex-row justify-between gap-6 lg:gap-0">
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex mb-5 text-dark w-fit pr-3 gap-2 items-center rounded-full py-1 px-2.5 bg-white shadow-xl shadow-dark/3 border-4 border-dark/5"
          >
            <Image
              src="/ball.svg"
              alt="Logo"
              width={1000}
              height={1000}
              className="size-4"
            />
            <p>Our Coaches</p>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl leading-tight md:leading-19 text-dark font-medium"
          >
            Built by <span className="text-accent">Players,</span> <br />
            Led by <span className="text-accent">Pros.</span>
          </motion.h1>
        </div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-3 items-end"
        >
          {[TennisRacketFreeIcons, TennisBallFreeIcons, Sport].map((icon, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="rounded-full h-fit w-fit bg-dark/5 hover:bg-dark transition-all text-dark hover:text-accent duration-300 p-2.5 cursor-pointer"
            >
              <HugeiconsIcon icon={icon} strokeWidth={2} className="size-5" />
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <div className="flex flex-col md:flex-row w-full gap-6 md:gap-12 mt-10">
        {coaches.map((coach, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
            whileHover={{ y: -10 }}
            className="w-full md:w-1/3 items-end flex h-96 md:h-110 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <Image
              src={coach.img}
              alt="Logo"
              width={1000}
              height={1000}
              className="h-full absolute w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.15 }}
              className="z-20 gap-4 flex w-full flex-col bottom-0 left-0 bg-white/15 rounded-lg m-3.5 backdrop-blur-[2.5px] p-4"
            >
              <h1 className="text-white font-medium text-xl md:text-2xl">{coach.name}</h1>
              <h1 className="text-white w-full text-sm">
                {coach.role} <br /> {coach.subtitle}
              </h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent transition-all cursor-pointer duration-300 text-dark py-2 px-5 rounded-full font-medium w-fit"
              >
                Book Session
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
