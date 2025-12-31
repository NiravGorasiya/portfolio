"use client";

import React from "react";
import { motion } from "framer-motion";

const About = () => {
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
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-12 py-16">

          {/* LEFT – INTRO */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Who I Am
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a professional frontend full stack web developer with nearly 4 years of
              experience. I specialize in building modern, responsive, and
              user-friendly websites using HTML, CSS, JavaScript, Tailwind CSS,
              and React. I always focus on clean code, performance.
            </p>
          </motion.div>

          {/* RIGHT – EDUCATION & EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* EDUCATION */}
            <div className="bg-[#1f242d] border border-gray-600 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-cyan-400 mb-2">
                Education
              </h4>
              <p className="text-gray-300">
                🎓 Bachelor of Computer Applications  
                <br />
                📍 Sutex Bank College of Computer Applications & Science
              </p>
            </div>

            {/* EXPERIENCE */}
            <div className="bg-[#1f242d] border border-gray-600 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-cyan-400 mb-2">
                Experience
              </h4>
              <p className="text-gray-300">
                💼 Full Stack Developer – 4 Years  
                <br />
                🚀 Built 50+ websites & templates  
                <br />
                🤝 Worked with international clients
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
