"use client";

import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "CSS", value: 90 },
  { name: "JavaScript", value: 85 },
  { name: "React", value: 80 },
  { name: "Tailwind CSS", value: 90 },
  { name: "Next.js", value: 75 },
  { name: "Node.js", value: 80 },
];

const Skills = () => {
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
          My <span className="text-cyan-400">Skills</span>
        </motion.h2>

        {/* SKILLS */}
        <div className="max-w-3xl mx-auto py-16 space-y-6">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="font-medium">{skill.name}</span>
                <span className="text-cyan-400">{skill.value}%</span>
              </div>

              <div className="w-full bg-[#1f242d] rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.value}%` }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="bg-cyan-500 h-3 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
