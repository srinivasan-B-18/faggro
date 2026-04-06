"use client";
import React from "react";
import { motion } from "framer-motion";
import tomato from "@/assets/corn.png"
import Image from "next/image";

const data = [
  {
    year: "2008",
    title: "Started With A Seed",
    desc: "One seed. One idea. One intention to grow better.",
  },
  {
    year: "2012",
    title: "Urban Expansion",
    desc: "We brought farming into balconies and rooftops.",
  },
  {
    year: "2018",
    title: "Growing Community",
    desc: "Thousands joined our sustainable mission.",
  },
  {
    year: "2024",
    title: "Future Vision",
    desc: "Innovating modern agriculture for urban life.",
  },
];

const OurHistory = () => {
  return (
    <div className="bg-white py-20 px-6 md:px-20 relative">

      <Image src={tomato} alt="tomato" width={500} height={500} className="absolute opacity-30 top-50 right-30 z-10"/>

      {/* Heading */}
      <div className="max-w-3xl mb-16">
        <h2 className="text-sm tracking-[0.3em] text-green-600 uppercase">
          Our History
        </h2>
        <h1 className="text-4xl md:text-5xl font-bold text-green-900 mt-3 leading-tight">
          The Story Behind Orgaanic Farm
        </h1>
      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Vertical Line */}
        <div className="absolute left-5 top-0 w-[2px] h-full bg-linear-to-b from-green-200 via-green-400 to-green-200"></div>

        <div className="flex flex-col gap-14">
          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative pl-16"
            >

              {/* Dot */}
              <div className="absolute left-0 top-2 w-10 h-10 flex items-center justify-center">
                <div className="w-4 h-4 bg-green-600 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.6)]"></div>
              </div>

              {/* Card */}
              <motion.div
                whileHover={{
                  y: -6,
                  boxShadow: "0px 20px 60px rgba(0,0,0,0.08)",
                }}
                className="bg-linear-to-br from-white to-green-50 border border-green-100 rounded-2xl p-6 md:p-8 transition-all"
              >
                <h1 className="text-2xl font-bold text-green-800">
                  {item.year}
                </h1>

                <h2 className="text-xl font-semibold text-green-900 mt-2">
                  {item.title}
                </h2>

                <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default OurHistory;