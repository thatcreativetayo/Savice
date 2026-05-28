"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const faqs = [
  {
    q: "How do I book a court on SAVICE?",
    a: "Download the SAVICE app or visit our website, select your preferred date and time, choose an available court, and confirm your booking with a secure payment. You'll receive an instant confirmation email.",
  },
  {
    q: "What programme is right for my skill level?",
    a: "We offer programmes for all levels — Beginner, Intermediate, and Advanced. During sign-up, you can take our quick skill assessment quiz to get a personalised recommendation from our coaching team.",
  },
  {
    q: "Can I change or cancel my session after booking?",
    a: "Yes. You can reschedule or cancel any session up to 24 hours before it starts via the app or website. Cancellations within 24 hours may be subject to a late fee.",
  },
  {
    q: "Do I need my own equipment to get started?",
    a: "Not at all. SAVICE provides high-quality rackets and balls at every facility for free. If you'd like to use your own gear, you're more than welcome to bring it.",
  },
  {
    q: "Do you offer refunds?",
    a: "Refunds are available for cancellations made more than 48 hours in advance. For special circumstances, please reach out to our support team and we'll do our best to help.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="min-h-screen bg-[#F1F1F1] relative w-full flex justify-center items-center py-12 md:py-20 px-4">
      <div className="w-full max-w-6xl flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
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
            <p>FAQ&apos;s</p>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-medium tracking-tight text-dark"
          >
            Courtside Questions
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-dark font-medium max-w-md text-base md:text-lg leading-relaxed"
          >
            Clear answers designed to help you play<br />with confidence.
          </motion.p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full md:w-[42%] rounded-2xl overflow-hidden flex-shrink-0 aspect-[4/5] relative"
          >
            <Image
              src="/faq.png"
              alt="Tennis player on court"
              fill
              className="object-cover"
            />
          </motion.div>

          <div className="w-full flex flex-col gap-2">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                className="bg-dark/3 rounded-xl overflow-hidden"
              >
                <motion.button
                  whileHover={{ backgroundColor: "rgba(0,0,0,0.05)" }}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-dark transition-colors"
                >
                  <span className="text-sm md:text-base">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-4 flex-shrink-0 w-7 h-7 rounded-lg bg-dark/5 flex items-center justify-center"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 5L7 9L11 5" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm text-dark/65 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
