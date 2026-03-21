"use client";
import React from "react";
import Image from "next/image";
import "./page.css";
import { motion } from "framer-motion";

const AboutPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  } as any;

  return (
    <div className="about-page w-full mt-12 py-10">
      <div className="container mx-auto px-6 md:px-12 pt-16">
        {/* Heading */}
        <h2 className="text-center tracking-tighter leading-tight max-w-3xl mx-auto text-4xl md:text-5xl primary-font text-[#442D00]">
          Where Purity Meets Global Quality
        </h2>
        <p className="max-w-4xl mx-auto text-center leading-relaxed text-base mt-3 text-gray-700">
          Delivering certified purity and global food safety excellence — every
          product from <span className="font-semibold text-[#442D00]">Turmericland</span> reflects our commitment to
          authenticity, hygiene, and trust.
        </p>

        {/* GRID SECTION */}
        <div className="py-12">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >

            {/* CARD 1 */}
            <motion.div variants={itemVariants} className="border border-gray-200 rounded-2xl p-6  bg-white flex flex-col justify-between h-[260px]">
              <div>
                <Image
                  src="/Images/Quality1.svg"
                  alt="Verified sourcing icon — certified farms and trusted suppliers"
                  width={40}
                  height={40}
                  className="w-16 h-16 "
                />
              </div>

              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#442D00] primary-font">Verified Sourcing</h4>
                <p className="text-gray-600 text-sm leading-7">
                  Sourced only from certified farms and trusted suppliers for guaranteed quality.
                </p>
              </div>
            </motion.div>

            {/* CARD 2 — Gradient Highlight */}
            <motion.div variants={itemVariants} className="rounded-2xl p-6  text-white bg-gradient-to-br from-[#442D00] to-[#AA7100] relative overflow-hidden flex flex-col justify-between h-[260px]">
              <div className="">
                <Image
                  src="/Images/Quality2.svg"
                  alt="Safety assured icon — strict hygiene standards and contamination-free processing"
                  width={40}
                  height={40}
                  className="w-16 h-16 "
                />
              </div>
              <div >
                <h4 className="text-xl font-semibold mb-2 text-white primary-font">
                  Safety Assured
                </h4>
                <p className="text-sm leading-7 text-white/90">
                  Processed under strict hygiene standards to ensure products are contamination-free.
                </p>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div variants={itemVariants} className="border border-gray-200 rounded-2xl p-6  bg-white flex flex-col justify-between h-[260px]">
              <div>
                <Image
                  src="/Images/Quality3.svg"
                  alt="Purity tested icon — every batch cleaned, graded, and purity-checked"
                  width={40}
                  height={40}
                  className="w-16 h-16 "
                />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#442D00] primary-font">
                  Purity Tested
                </h4>
                <p className="text-gray-600 text-sm leading-7">
                  Every batch is cleaned, graded, and purity-checked to retain its natural integrity.
                </p>
              </div>
            </motion.div>

            {/* CARD 4 */}
            <motion.div variants={itemVariants} className="border border-gray-200 rounded-2xl p-6  bg-white flex flex-col justify-between h-[260px]">
              <div>
                <Image
                  src="/Images/Quality4.svg"
                  alt="Export ready icon — global compliance checks before shipment dispatch"
                  width={40}
                  height={40}
                  className="w-16 h-16"
                />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#442D00] primary-font">
                  Export-Ready Inspection
                </h4>
                <p className="text-gray-600 text-sm leading-7">
                  Each shipment passes global compliance checks before dispatch.
                </p>
              </div>
            </motion.div>

            {/* CARD 5 */}
            <motion.div variants={itemVariants} className="border border-gray-200 rounded-2xl p-6  bg-white flex flex-col justify-between h-[260px]">
              <div>
                <Image
                  src="/Images/Quality5.svg"
                  alt="Freshness preserved icon — controlled storage conditions maintaining aroma and texture"
                  width={40}
                  height={40}
                  className="w-16 h-16"
                />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#442D00] primary-font">
                  Freshness Preserved
                </h4>
                <p className="text-gray-600 text-sm leading-7">
                  Stored in controlled conditions to maintain aroma, texture, and freshness.
                </p>
              </div>
            </motion.div>

            {/* CARD 6 */}
            <motion.div variants={itemVariants} className="border border-gray-200 rounded-2xl p-6  bg-white flex flex-col justify-between h-[260px]">
              <div>
                <Image
                  src="/Images/Quality6.svg"
                  alt="Consistent excellence icon — GMP-based quality monitoring in every delivery"
                  width={40}
                  height={40}
                  className="w-16 h-16"
                />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#442D00] primary-font">
                  Consistent Excellence
                </h4>
                <p className="text-gray-600 text-sm leading-7">
                  GMP-based monitoring ensures the same high quality in every delivery.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;