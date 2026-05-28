"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Programmes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const programmes = [
    {
      title: "Programme 1",
      subtitle: "Beginner Bootcamp.",
      features: [
        "6 weeks of coached sessions.",
        "Court access for practice.",
        "Certificate of completion.",
      ],
      price: "From $89/Month",
    },
    {
      title: "Programme 2",
      subtitle: "Intermediate Training.",
      features: [
        "8 weeks of coached sessions.",
        "Court access for practice.",
        "Certificate of completion.",
      ],
      price: "From $129/Month",
    },
    {
      title: "Programme 3",
      subtitle: "Advanced Mastery.",
      features: [
        "12 weeks of coached sessions.",
        "Court access for practice.",
        "Certificate of completion.",
      ],
      price: "From $189/Month",
    },
  ];

  return (
    <div ref={ref} className="min-h-screen lg:h-[143vh] relative flex flex-col lg:flex-row justify-center items-center w-full">
      <Image
        src="/programme.png"
        alt="Logo"
        width={2000}
        height={2000}
        className="w-full object-cover h-full absolute inset-0 z-0"
      />
      
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 h-full p-6 md:p-10 z-10 flex flex-col lg:absolute lg:left-0"
      >
        <div className="flex mb-7 text-dark w-fit pr-3 gap-2 items-center rounded-full py-1 px-2.5 bg-white shadow-xl shadow-dark/3 border-4 border-dark/5">
          <Image
            src="/ball.svg"
            alt="Logo"
            width={1000}
            height={1000}
            className="size-4"
          />
          <p>Programmes</p>
        </div>
        
        <h1 className="font-medium leading-tight md:leading-19 text-4xl md:text-6xl text-white">
          Find your <span className="text-accent">Programme.</span> <br />
          Own your <span className="text-accent">Game.</span>
        </h1>
        
        <p className="text-white mt-5 pr-0 lg:pr-6 text-base md:text-lg font-medium">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur eos, error expedita repellat nihil voluptates nostrum eius repellendus recusandae natus nemo officiis autem asperiores culpa? Quia vero non veniam ratione.
        </p>
      </motion.div>
      
      <div className="w-full lg:w-1/2 gap-6 h-full p-6 md:p-10 lg:pl-24 flex flex-col z-10 lg:absolute lg:right-0">
        {programmes.map((prog, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            whileHover={{ scale: 1.02, x: -5 }}
            className="w-full h-fit p-5 rounded-2xl flex flex-col gap-6 bg-white/15 backdrop-blur-xs cursor-pointer"
          >
            <h1 className="text-2xl md:text-3xl font-medium text-white">
              {prog.title} <br />
              {prog.subtitle}
            </h1>
            <div className="flex flex-col gap-4">
              {prog.features.map((feature, j) => (
                <motion.h1
                  key={j}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.15 + j * 0.1 }}
                  className="text-white font-medium text-sm md:text-base"
                >
                  {feature}
                </motion.h1>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-2.5 bg-accent transition-all duration-300 cursor-pointer w-fit px-5 rounded-full text-dark font-medium"
            >
              {prog.price}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
