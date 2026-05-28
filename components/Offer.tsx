"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Offer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const offers = [
    {
      img: "/offer1.jpg",
      title: "Fresh Courts.",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus architecto totam ipsam nostrum consequuntur accusamus distinctio id eaque voluptatem.",
      btn: "Book a court",
    },
    {
      img: "/offer2.jpg",
      title: "Professional Coaching.",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus architecto totam ipsam nostrum consequuntur accusamus distinctio id eaque voluptatem.",
      btn: "Learn More",
    },
    {
      img: "/about3.png",
      title: "Performance Tracking.",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus architecto totam ipsam nostrum consequuntur accusamus distinctio id eaque voluptatem.",
      btn: "Learn More",
    },
  ];

  return (
    <div ref={ref} className="min-h-screen p-6 md:p-16 lg:p-32 relative flex flex-col justify-center items-center w-full bg-[#F1F1F1]">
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
        <p>What we offer</p>
      </motion.div>
      
      <div className="flex flex-col w-full">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl max-w-3xl mx-auto leading-tight md:leading-19 text-center text-dark font-medium"
        >
          Everything the <span className="text-accent">Game Demands.</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-dark text-base md:text-lg text-center mt-5 font-medium px-4"
        >
          Three pillars. One platform. Built for players who train like it matters.
        </motion.p>
        
        <div className="flex flex-col md:flex-row w-full gap-6 md:gap-12 mt-10">
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
              whileHover={{ y: -10 }}
              className="w-full md:w-1/3 h-96 md:h-110 relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={offer.img}
                alt="Logo"
                width={1000}
                height={1000}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="absolute gap-4 flex flex-col bottom-0 left-0 bg-white/15 rounded-lg m-3.5 backdrop-blur-[2.5px] p-4"
              >
                <h1 className="text-white font-medium text-xl md:text-2xl">{offer.title}</h1>
                <h1 className="text-white text-sm">{offer.desc}</h1>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-accent transition-all cursor-pointer duration-300 text-dark py-2 px-5 rounded-full font-medium w-fit"
                >
                  {offer.btn}
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
