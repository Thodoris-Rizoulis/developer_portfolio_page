"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Service } from "@/typings";

type Props = {
  services: Service[];
};

function Services({ services }: Props) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center max-w-7xl mx-auto px-4 sm:px-10 py-16 md:py-28 text-center">
      <h3 className="uppercase tracking-[20px] text-gray-500 text-2xl mb-4 -mr-[20px]">
        SERVICES
      </h3>
      <p className="text-gray-400 max-w-2xl mb-10">
        Freelance projects, fixed scope or hourly. Tell me the problem and I&apos;ll suggest the simplest thing that will work.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-5xl text-left">
        {services.map((service, i) => (
          <motion.div
            key={service._id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-lg bg-[#292929] border border-gray-700/60 p-6 hover:border-[#F7AB0A]/50 transition-colors"
          >
            <h4 className="text-xl font-semibold mb-2">
              <span className="text-[#F7AB0A] mr-2">0{i + 1}</span>
              {service.title}
            </h4>
            <p className="text-gray-300 text-sm mb-3">{service.summary}</p>
            {service.points && service.points.length > 0 && (
              <ul className="list-disc list-inside space-y-1 text-gray-400 text-sm">
                {service.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>

      <Link href="#contact" className="mt-10">
        <button className="ctaButton">Get a quote</button>
      </Link>
    </div>
  );
}

export default Services;
