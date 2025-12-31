"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const projects = [
  { src: "/Rectangle1.png", alt: "Project 1" },
  { src: "/Rectangle2.png", alt: "Project 2" },
  { src: "/Rectangle3.png", alt: "Project 3" },
  { src: "/Rectangle4.png", alt: "Project 4" },
  { src: "/Rectangle5.png", alt: "Project 5" },
  { src: "/Rectangle6.png", alt: "Project 6" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Project = () => {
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
          My <span className="text-cyan-400">Portfolio</span>
        </motion.h2>

        {/* PROJECT GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 py-16"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-xl border border-gray-600"
            >
              <Image
                src={project.src}
                alt={project.alt}
                width={400}
                height={300}
                className="rounded-xl"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-cyan-500/10 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                <span className="text-cyan-400 font-semibold text-lg">
                  View Project
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Project;
