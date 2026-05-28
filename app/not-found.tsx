"use client";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist. Return to Savice homepage to book courts and find coaches.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden">
        <Image
          src="/herobg.png"
          alt="Tennis court background"
          fill
          className="object-cover z-0"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-0" />
        
        <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex mb-8 text-dark w-fit pr-3 gap-2 items-center rounded-full py-1 px-2.5 bg-white shadow-xl border-4 border-dark/5"
          >
            <Image
              src="/ball.svg"
              alt="Tennis ball icon"
              width={1000}
              height={1000}
              className="size-4"
            />
            <p className="text-sm md:text-base">Out of Bounds</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center gap-6"
          >
            <h1 className="text-8xl md:text-[180px] font-bold text-accent leading-none">
              404
            </h1>
            
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl md:text-5xl font-semibold text-white">
                Game. Set. <span className="text-accent">Lost.</span>
              </h2>
              <p className="text-base md:text-lg text-white/80 font-medium max-w-md">
                Looks like this page went out of bounds. Let&apos;s get you back on the court.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/"
                  className="inline-block bg-accent text-dark font-semibold px-8 py-3 rounded-full transition-all duration-300"
                  aria-label="Return to Savice homepage"
                >
                  Back to Home
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/book"
                  className="inline-block border-2 border-white text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:bg-white/10"
                  aria-label="Book a tennis court"
                >
                  Book a Court
                </Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <p className="text-white/50 text-sm">Error Code: 404 - Page Not Found</p>
          </motion.div>
        </div>
      </div>
    </>
  );
}
