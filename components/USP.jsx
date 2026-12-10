"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  Smile,
  ClipboardCheck,
  WalletCards,
  Hospital,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

const leftUsps = [
  {
    icon: UserRound,
    number: "01",
    title: "Personalised Treatment",
    tagline:
      "Don’t just get a dental treatment. Get a treatment plan made for you.",
    description:
      "Every patient’s dental condition, concerns and treatment needs are different. Get a treatment plan based on your individual needs.",
  },
  {
    icon: ClipboardCheck,
    number: "03",
    title: "Clear Treatment Planning",
    tagline:
      "Know your problem. Understand your options. Then decide your treatment.",
    description:
      "Understand your dental problem, available treatment options, expected process, duration and cost before treatment begins.",
  },
  {
    icon: WalletCards,
    number: "04",
    title: "Affordable + Flexible EMI",
    tagline:
      "Don’t postpone the treatment you need because of the cost.",
    description:
      "Reasonable pricing and flexible EMI options help make treatment easier to plan without the full financial burden at once.",
  },
];

const rightUsps = [
  {
    icon: Smile,
    number: "02",
    title: "Braces Expertise",
    tagline:
      "Get a braces plan designed for your smile and bite.",
    description:
      "Treatment planning based on teeth alignment, spacing and bite, with proper assessment before starting treatment.",
  },
  {
    icon: Hospital,
    number: "05",
    title: "Complete Dental Care",
    tagline:
      "Get your dental care under one roof.",
    description:
      "Braces, cleaning, fillings, root canal treatment, gum care, wisdom tooth problems and other common dental concerns.",
  },
  {
    icon: HeartHandshake,
    number: "06",
    title: "Gentle & Comfortable Care",
    tagline:
      "Dental treatment shouldn’t feel scary. Get treated with care and comfort.",
    description:
      "A gentle and comfortable treatment experience, especially for patients who feel nervous, anxious or hesitant about visiting a dentist.",
  },
];

const Usp = () => {
  return (
    <section className="w-full overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="
              text-[10px] font-semibold uppercase
              tracking-[0.35em] text-[#7C4DCC]
              sm:text-xs
            "
          >
            Why Choose SG Dental Care for Dental Treatments ?
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="
              mt-3 font-heading
              text-3xl font-medium leading-[1.08]
              tracking-tight text-[#30243F]
              sm:text-4xl lg:text-5xl
            "
          >
            Dental care that puts
            <span className="block italic text-[#7C4DCC]">
              you first.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="
              mx-auto mt-5 max-w-2xl
              text-sm leading-7 text-[#756A80]
              sm:text-base
            "
          >
            From personalised treatment planning to comfortable care,
            every part of your dental journey is designed to help you
            understand your options and make confident decisions.
          </motion.p>
        </div>

        {/* Main USP Layout */}
        <div
          className="
            mt-14 grid items-center gap-8
            lg:mt-20
            lg:grid-cols-[1fr_1.15fr_1fr]
            lg:gap-10
          "
        >
          {/* LEFT USP */}
          <div className="order-2 flex flex-col gap-5 lg:order-1">
            {leftUsps.map((usp, index) => (
              <USPCard
                key={usp.number}
                usp={usp}
                index={index}
                direction="left"
              />
            ))}
          </div>

          {/* CENTER IMAGE */}
          <div className="order-1 lg:order-2">
            <CenterImage />
          </div>

          {/* RIGHT USP */}
          <div className="order-3 flex flex-col gap-5">
            {rightUsps.map((usp, index) => (
              <USPCard
                key={usp.number}
                usp={usp}
                index={index + 3}
                direction="right"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------
   CENTER IMAGE
----------------------------------------- */

const CenterImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto max-w-105"
    >
      {/* Outer glow */}
      <div
        className="
          absolute -inset-5
          rounded-[40px]
          bg-[#7C4DCC]/8
          blur-3xl
        "
      />

      {/* Image */}
      <div
        className="
          relative overflow-hidden
          rounded-[32px]
          border border-[#E8DFF0]
          bg-[#F3EEFA]
          shadow-[0_20px_70px_rgba(109,63,169,0.14)]
        "
      >
        <img
          src="/USP/SG USP.png"
          alt="SG Dental Care Clinic"
          className="
            aspect-4/5
            w-full
            object-cover
            transition-transform duration-700
            hover:scale-[1.03]
          "
        />

        {/* Image overlay */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-linear-to-t
            from-[#30243F]/30
            via-transparent
            to-white/10
          "
        />

        {/* Floating badge */}
        <div
          className="
            absolute bottom-5 left-5 right-5
            rounded-2xl
            border border-white/50
            bg-white/80
            px-4 py-3
            shadow-[0_10px_35px_rgba(48,36,63,0.12)]
            backdrop-blur-xl
          "
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7C4DCC]">
            SG Dental Care
          </p>

          <p className="mt-1 text-sm font-medium text-[#30243F]">
            Care you can feel confident about.
          </p>
        </div>
      </div>

      {/* Decorative circles */}
      <div
        className="
          absolute -right-5 -top-5
          hidden size-14 rounded-full
          border border-[#DCCCEB]
          bg-[#F3EEFA]
          sm:block
        "
      />

      <div
        className="
          absolute -bottom-4 -left-4
          hidden size-10 rounded-full
          border border-[#E8DFF0]
          bg-white
          sm:block
        "
      />
    </motion.div>
  );
};

/* ----------------------------------------
   USP CARD
----------------------------------------- */

const USPCard = ({ usp, index, direction }) => {
  const Icon = usp.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: direction === "left" ? -25 : 25,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        margin: "-50px",
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        ease: "easeOut",
      }}
      whileHover={{
        y: -4,
      }}
      className="
        group relative
        rounded-2xl
        border border-[#E8DFF0]
        bg-white
        p-5
        shadow-[0_8px_30px_rgba(109,63,169,0.045)]
        transition-all duration-400
        hover:border-[#D4C0E7]
        hover:shadow-[0_15px_45px_rgba(109,63,169,0.10)]
        sm:p-6
      "
    >
      {/* Soft background glow */}
      <div
        className="
          pointer-events-none
          absolute -right-10 -top-10
          size-24 rounded-full
          bg-[#7C4DCC]/4
          blur-2xl
          transition-all duration-500
          group-hover:bg-[#7C4DCC]/10
        "
      />

      <div className="relative flex items-start gap-4">

        {/* Icon */}
        <div
          className="
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl
            border border-[#E8DFF0]
            bg-[#F3EEFA]
            text-[#7C4DCC]
            transition-all duration-300
            group-hover:scale-105
            group-hover:border-[#D8C6EA]
            group-hover:bg-[#EDE4F7]
          "
        >
          <Icon
            className="size-4.75"
            strokeWidth={1.7}
          />
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">

          {/* Number */}
          <div className="flex items-center gap-2">
            <span
              className="
                text-[9px] font-bold
                tracking-[0.18em]
                text-[#B29BC7]
              "
            >
              {usp.number}
            </span>

            <span className="h-px w-5 bg-[#E8DFF0]" />
          </div>

          <h3
            className="
              mt-1
              font-heading
              text-base font-semibold
              leading-6 text-[#30243F]
              sm:text-lg
            "
          >
            {usp.title}
          </h3>
        </div>

        {/* Arrow */}
        <div
          className="
            hidden size-8 shrink-0
            items-center justify-center
            rounded-full
            border border-[#E8DFF0]
            text-[#7C4DCC]
            opacity-0
            translate-y-1
            transition-all duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
            sm:flex
          "
        >
          <ArrowUpRight className="size-3.5" />
        </div>
      </div>

      {/* Tagline */}
      <p
        className="
          relative mt-4
          text-xs font-medium
          leading-5 text-[#6D3FA9]
          sm:text-[13px]
        "
      >
        {usp.tagline}
      </p>

      {/* Description */}
      <p
        className="
          relative mt-2
          text-[11px]
          leading-5 text-[#756A80]
          sm:text-xs
        "
      >
        {usp.description}
      </p>

      {/* Bottom accent */}
      <div
        className="
          absolute bottom-0 left-0
          h-0.5 w-0
          rounded-full
          bg-[#7C4DCC]
          transition-all duration-500
          group-hover:w-full
        "
      />
    </motion.div>
  );
};

export default Usp;