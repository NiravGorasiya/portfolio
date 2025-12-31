"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export const Navbar = () => {
  return (
    <header className="bg-darkbg text-white overflow-hidden">
      <div className="container mx-auto px-4">

        {/* ================= NAVBAR ================= */}
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between h-16"
        >
          <Image src="/logo1.png" alt="logo" width={110} height={44} priority />

          <ul className="hidden md:flex gap-8 text-lg font-medium">
            {["Home", "About", "Skills", "Services", "Portfolio", "Contact"].map(
              (item) => (
                <li
                  key={item}
                  className="cursor-pointer hover:text-cyan-400 transition"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </motion.nav>

        {/* ================= HERO FULL SCREEN (CENTER TEXT) ================= */}
        <section className="min-h-[calc(100vh-64px)] flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            {/* NAME */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-extrabold leading-tight"
            >
              Nirav Gorasiya
            </motion.h1>

            {/* ROLE */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-4 text-cyan-400 text-2xl font-medium"
            >
              Full Stack Developer
            </motion.p>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-6 text-gray-300 text-lg md:text-xl leading-relaxed"
            >
              I'm a professional full stack web developer with strong skills in HTML,
              CSS, JavaScript, Tailwind. I have been working in
              this field for almost 4 years and have successfully completed
              projects with 100% client satisfaction.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="mt-8 flex justify-center gap-6"
            >
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0px 0px 18px rgba(34,211,238,0.8)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-3 rounded-md text-lg font-semibold"
              >
                Download CV
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.08,
                  backgroundColor: "#22d3ee",
                  color: "#000",
                }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-cyan-500 text-cyan-400 px-8 py-3 rounded-md text-lg"
              >
                Portfolio
              </motion.button>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </header>
  );
};
