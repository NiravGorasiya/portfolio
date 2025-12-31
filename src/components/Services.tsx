"use client";

import React from "react";
import { motion } from "framer-motion";

const Services = () => {
  return (
    <section className="bg-darkbg text-white">
      <div className="container mx-auto px-4 py-16">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center font-bold text-3xl"
        >
          My <span className="text-cyan-400">Services</span>
        </motion.h2>

        {/* SERVICES GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 py-16">

          {/* FRONTEND */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-[#1f242d] border border-gray-600 p-8 rounded-xl"
          >
            <h5 className="font-bold text-2xl text-center text-cyan-500 mb-4">
              Frontend Development
            </h5>
            <p className="text-lg text-center text-gray-300">
              I build modern, responsive, and user-friendly interfaces using
              React, Next.js, Tailwind CSS, and JavaScript with clean,
              maintainable, and scalable code.
            </p>
          </motion.div>

          {/* BACKEND */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-[#1f242d] border border-gray-600 p-8 rounded-xl"
          >
            <h5 className="font-bold text-2xl text-center text-cyan-500 mb-4">
              Backend Development
            </h5>
            <p className="text-lg text-center text-gray-300">
              I develop secure and scalable backend systems using Node.js,
              Express, and databases like MongoDB and PostgreSQL, following best
              performance and architectural practices.
            </p>
          </motion.div>

          {/* AUTH & SECURITY */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-[#1f242d] border border-gray-600 p-8 rounded-xl"
          >
            <h5 className="font-bold text-2xl text-center text-cyan-500 mb-4">
              Authentication & Security
            </h5>
            <p className="text-lg text-center text-gray-300">
              I implement secure authentication systems using JWT, role-based
              access control, password encryption, and best security practices
              to protect applications and user data.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
