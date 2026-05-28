"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    { name: "Marcus Okafor", year: "2024", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga similique veniam eligendi incidunt perferendis asperiores minus dolorum unde nam autem? Labore ipsa ea rerum saepe veniam cupiditate vitae quas exercitationem." },
    { name: "Sarah Johnson", year: "2023", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga similique veniam eligendi incidunt perferendis asperiores minus dolorum unde nam autem? Labore ipsa ea rerum saepe veniam cupiditate vitae quas exercitationem." },
    { name: "David Chen", year: "2024", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga similique veniam eligendi incidunt perferendis asperiores minus dolorum unde nam autem? Labore ipsa ea rerum saepe veniam cupiditate vitae quas exercitationem." },
    { name: "Emma Wilson", year: "2023", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga similique veniam eligendi incidunt perferendis asperiores minus dolorum unde nam autem? Labore ipsa ea rerum saepe veniam cupiditate vitae quas exercitationem." },
  ];

  return (
    <div ref={ref} className="min-h-screen h-full bg-[#eee] overflow-hidden p-6 md:p-16 lg:p-32 relative flex flex-col justify-center items-center w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 33 }}
        animate={isInView ? { opacity: 0.32, scale: 1, rotate: 33 } : {}}
        transition={{ duration: 1 }}
      >
        <Image
          src="/bat.png"
          alt="Logo"
          width={1000}
          height={1000}
          className="absolute z-0 w-64 md:w-120 h-auto -top-12 md:-top-24 -right-12 md:-right-18"
        />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.32, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <Image
          src="/ball2.svg"
          alt="Logo"
          width={1000}
          height={1000}
          className="absolute z-0 w-64 md:w-120 h-auto -bottom-20 md:-bottom-36 -left-20 md:-left-36"
        />
      </motion.div>
      
      <div className="flex z-20 justify-center items-center flex-col w-full">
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
          <p>Testimonials</p>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl text-center font-medium text-dark"
        >
          What Our Players Say.
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-dark max-w-2xl text-center mt-6 font-medium text-base md:text-lg px-4"
        >
          Real results from real members. Here&apos;s what the SAVICE community has to say.
        </motion.p>
        
        <div className="grid mt-10 md:mt-15 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white h-96 rounded-2xl flex flex-col justify-between p-5 cursor-pointer"
            >
              <p className="text-dark font-medium text-sm md:text-base">
                &#34;{testimonial.text}&#34;
              </p>
              <div className="flex gap-2 items-center">
                <Image
                  src="/coach1.png"
                  alt="Logo"
                  width={1000}
                  height={1000}
                  className="size-9 object-cover rounded-full"
                />
                <div className="flex flex-col">
                  <h1 className="font-medium text-dark">{testimonial.name}</h1>
                  <p className="text-dark/50 text-sm">Member since {testimonial.year}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
