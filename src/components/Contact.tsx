"use client";

import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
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
          Contact <span className="text-cyan-400">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 items-center py-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* PARAGRAPH */}
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a professional frontend web developer with experience in
              designing and developing modern, responsive websites. I have
              successfully completed 50+ projects for clients worldwide.
              If you are looking for a reliable developer for your personal
              or business website, feel free to contact me.
            </p>

            {/* CONTACT DETAILS */}
            <div className="space-y-3 text-lg">
              <p className="flex items-center gap-3">
                <span className="text-cyan-400">📞</span>
                <span>+91 7069224753</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="text-cyan-400">📧</span>
                <span>niravgorasiya10@email.com</span>
              </p>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-[#242b36] p-8 rounded-xl shadow-lg"
          >
            <form className="space-y-4">

              <div className="grid grid-cols-2 gap-4">
                <input
                  className="w-full px-4 py-3 bg-[#1f242d] border border-gray-600 rounded-md outline-none focus:border-cyan-400 transition"
                  type="text"
                  placeholder="First Name"
                />
                <input
                  className="w-full px-4 py-3 bg-[#1f242d] border border-gray-600 rounded-md outline-none focus:border-cyan-400 transition"
                  type="text"
                  placeholder="Last Name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  className="w-full px-4 py-3 bg-[#1f242d] border border-gray-600 rounded-md outline-none focus:border-cyan-400 transition"
                  type="text"
                  placeholder="Phone"
                />
                <input
                  className="w-full px-4 py-3 bg-[#1f242d] border border-gray-600 rounded-md outline-none focus:border-cyan-400 transition"
                  type="text"
                  placeholder="Subject"
                />
              </div>

              <input
                className="w-full px-4 py-3 bg-[#1f242d] border border-gray-600 rounded-md outline-none focus:border-cyan-400 transition"
                type="email"
                placeholder="Email"
              />

              <textarea
                className="w-full px-4 py-3 bg-[#1f242d] border border-gray-600 rounded-md outline-none focus:border-cyan-400 transition min-h-[120px]"
                placeholder="Message"
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-black px-6 py-3 rounded-md font-semibold transition"
              >
                Submit
              </motion.button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
