"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    code: "01",
    title: "Root Canal Treatment",
    description:
      "Comfort-focused root canal treatment to help save your natural tooth and restore normal function.",
  },
  {
    code: "02",
    title: "Braces & Teeth Alignment",
    description:
      "Get a braces plan designed around your teeth alignment, spacing, bite and smile goals.",
  },
  {
    code: "03",
    title: "Dental Cleaning",
    description:
      "Professional teeth cleaning to remove plaque and buildup and help maintain healthy gums and teeth.",
  },
  {
    code: "04",
    title: "Tooth Filling",
    description:
      "Restore damaged or decayed teeth with appropriate filling treatment while preserving your natural tooth.",
  },
  {
    code: "05",
    title: "Wisdom Tooth Care",
    description:
      "Assessment and treatment planning for painful, impacted or problematic wisdom teeth.",
  },
  {
    code: "06",
    title: "Gum Care",
    description:
      "Focused dental care for gum health, bleeding gums, inflammation and other common gum concerns.",
  },
  {
    code: "07",
    title: "General Dental Care",
    description:
      "Complete care for common dental concerns with clear guidance and a personalised treatment plan.",
  },
];

const Services = () => {
  return (
    <section className="w-full bg-[#FBF9FE] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="
                inline-flex items-center
                rounded-full
                border border-[#E8DFF0]
                bg-[#F3EEFA]
                px-3 py-1.5
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-[#7C4DCC]
              "
            >
              Our Services
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="
                mt-4
                font-heading
                text-3xl font-semibold
                leading-[1.1]
                tracking-tight
                text-[#30243F]
                sm:text-4xl
                lg:text-5xl
              "
            >
              Complete dental care,
              <span className="block text-[#7C4DCC]">
                under one roof.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="
                mt-4 max-w-2xl
                text-sm leading-7
                text-[#756A80]
                sm:text-base
              "
            >
              From routine dental care to braces and restorative treatments,
              get clear guidance and personalised care for your dental needs.
            </motion.p>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/contact"
              className="
                group inline-flex items-center gap-2
                rounded-full
                bg-[#30243F]
                px-5 py-3
                text-xs font-semibold
                text-white
                shadow-[0_10px_30px_rgba(48,36,63,0.14)]
                transition-all duration-300
                hover:bg-[#7C4DCC]
                hover:shadow-[0_12px_35px_rgba(124,77,204,0.22)]
              "
            >
              Book an Appointment

              <span
                className="
                  flex size-6 items-center justify-center
                  rounded-full
                  bg-white/10
                  transition-transform duration-300
                  group-hover:translate-x-0.5
                "
              >
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div
          className="
            mt-12
            grid grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:grid-cols-3
            lg:mt-14
          "
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.code}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-50px",
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
      }}
      whileHover={{
        y: -4,
      }}
      className="
        group relative
        min-h-[225px]
        overflow-hidden
        rounded-2xl
        border border-[#E8DFF0]
        bg-white
        p-5
        shadow-[0_8px_30px_rgba(109,63,169,0.045)]
        transition-all duration-400
        hover:border-[#D6C3E7]
        hover:shadow-[0_18px_45px_rgba(109,63,169,0.10)]
        sm:p-6
      "
    >
      {/* Soft corner glow */}
      <div
        className="
          pointer-events-none
          absolute -right-12 -top-12
          size-28
          rounded-full
          bg-[#7C4DCC]/[0.06]
          blur-2xl
          transition-all duration-500
          group-hover:bg-[#7C4DCC]/[0.12]
        "
      />

      {/* Service Number */}
      <div
        className="
          relative
          flex size-10
          items-center justify-center
          rounded-xl
          bg-[#F3EEFA]
          text-[10px] font-bold
          tracking-[0.08em]
          text-[#7C4DCC]
          transition-all duration-300
          group-hover:bg-[#7C4DCC]
          group-hover:text-white
        "
      >
        {service.code}
      </div>

      {/* Content */}
      <div className="relative mt-5">
        <h3
          className="
            font-heading
            text-lg font-semibold
            leading-7
            text-[#30243F]
            transition-colors duration-300
            group-hover:text-[#6D3FA9]
          "
        >
          {service.title}
        </h3>

        <p
          className="
            mt-2
            max-w-sm
            text-xs leading-6
            text-[#756A80]
            sm:text-[13px]
          "
        >
          {service.description}
        </p>
      </div>

      {/* Learn More */}
      <Link
        href="/services"
        className="
          absolute bottom-5 left-5
          inline-flex items-center gap-1.5
          text-[11px] font-semibold
          text-[#7C4DCC]
          transition-all duration-300
          sm:left-6
        "
      >
        <span>Learn more</span>

        <ArrowUpRight
          className="
            size-3.5
            transition-transform duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1
          "
        />
      </Link>

      {/* Bottom line */}
      <div
        className="
          absolute bottom-0 left-0
          h-[2px] w-0
          bg-[#7C4DCC]
          transition-all duration-500
          group-hover:w-full
        "
      />
    </motion.div>
  );
};

export default Services;