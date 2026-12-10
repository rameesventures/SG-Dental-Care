
"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ClipboardCheck,
  Stethoscope,
  Sparkles,
  CalendarCheck,
  Smile,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Share Your Concern & Opinion",
    description:
      "Tell us about your dental concern, symptoms or the treatment you are looking for.",
  },
  {
    number: "02",
    icon: Stethoscope,
    title: "Get Your Dental Assessment",
    description:
      "Our dentist examines your condition and explains what may be causing the problem.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Understand Your Options",
    description:
      "Know your treatment choices, expected process, duration and estimated cost before deciding.",
  },
  {
    number: "04",
    icon: CalendarCheck,
    title: "Plan Your Treatment",
    description:
      "Once you are comfortable with the plan, we schedule your treatment according to your needs.",
  },
  {
    number: "05",
    icon: Smile,
    title: "Get Comfortable Care",
    description:
      "Receive personalised dental care with a focus on comfort, clarity and a confident smile.",
  },
];

const ProcessCard = ({ step, index }) => {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.3,
  });

  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
            }
          : {
              opacity: 0,
              y: 30,
            }
      }
      transition={{
        opacity: {
          duration: 0.7,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        },
        y: {
          duration: 0.7,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="relative flex flex-col items-center"
    >
      {/* Smooth floating wrapper */}
      <motion.div
        animate={
          isInView
            ? {
                y: [0, -12, 0, 12, 0],
              }
            : {
                y: 0,
              }
        }
        transition={{
          duration: 7 + index * 0.5,
          repeat: isInView ? Infinity : 0,
          ease: "easeInOut",
          delay: index * 0.25,
        }}
        className="w-full lg:w-[180px]"
      >
        {/* Card */}
        <div
          className="
            group relative z-10
            w-full
            rounded-2xl
            border border-[#E8DFF0]/70
            bg-white
            px-5 py-6
            shadow-[0_15px_45px_rgba(0,0,0,0.10)]
            transition-all duration-500

            hover:border-[#CDB8E8]
            hover:shadow-[0_20px_50px_rgba(124,77,204,0.18)]

            sm:px-6
            lg:min-h-[270px]
          "
        >
          {/* Icon */}
          <div
            className="
              mx-auto
              flex size-12
              items-center justify-center
              rounded-full
              border border-[#E8DFF0]
              bg-[#F3EEFA]
              text-[#7C4DCC]
              transition-all duration-500

              group-hover:scale-105
              group-hover:bg-[#7C4DCC]
              group-hover:text-white

              lg:size-14
            "
          >
            <Icon
              className="size-5 lg:size-6"
              strokeWidth={1.7}
            />
          </div>

          {/* Step */}
          <p
            className="
              mt-4
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.22em]
              text-[#7C4DCC]
            "
          >
            Step {step.number}
          </p>

          {/* Title */}
          <h3
            className="
              mt-2
              font-heading
              text-base
              font-semibold
              leading-6
              text-[#30243F]
            "
          >
            {step.title}
          </h3>

          {/* Description */}
          <p
            className="
              mt-2
              text-xs
              leading-5
              text-[#756A80]
            "
          >
            {step.description}
          </p>

          {/* Bottom Hover Accent */}
          <div
            className="
              absolute bottom-0 left-0
              h-[2px] w-0
              bg-[#7C4DCC]
              transition-all duration-500
              group-hover:w-full
            "
          />
        </div>
      </motion.div>

      {/* Bottom connector dot */}
      <div
        className="
          absolute
          bottom-[-28px]
          left-1/2
          hidden
          size-2
          -translate-x-1/2
          rounded-full
          bg-[#CDB8E8]
          lg:block
        "
      />
    </motion.div>
  );
};

const Process = () => {
  return (
    <section
      className="
        relative w-full overflow-hidden
        bg-[#30243F]
        px-4 py-16
        sm:px-6
        lg:px-8 lg:py-24
      "
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 top-10
          h-80 w-80
          rounded-full
          bg-[#7C4DCC]/20
          blur-[100px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 bottom-0
          h-96 w-96
          rounded-full
          bg-[#CDB8E8]/10
          blur-[120px]
        "
      />

      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-[0.05]
          bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)]
          bg-[size:44px_44px]
        "
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div
          className="
            flex flex-col gap-6
            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >
          <div className="max-w-2xl">
            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.3em]
                text-[#CDB8E8]
              "
            >
              How It Works
            </p>

            <h2
              className="
                mt-3
                font-heading
                text-3xl
                font-medium
                leading-tight
                tracking-tight
                text-white
                sm:text-4xl
                lg:text-5xl
              "
            >
              From Your Concern
              <span className="block italic text-[#CDB8E8]">
                to Better Dental Care.
              </span>
            </h2>

            <p
              className="
                mt-4 max-w-xl
                text-sm leading-7
                text-white/60
                sm:text-base
              "
            >
              A simple, transparent process designed to help you
              understand your dental needs and move forward with
              confidence.
            </p>
          </div>

          <Link
            href="/contact"
            className="
              inline-flex
              w-fit
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-[#CDB8E8]
              px-6 py-3
              text-xs
              font-semibold
              uppercase
              tracking-[0.12em]
              text-[#30243F]
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-white
            "
          >
            Book Your Appointment
          </Link>
        </div>

        {/* Cards */}
        <div className="relative mt-12 pb-8 lg:mt-16">

          {/* Bottom connecting line */}
          <div
            aria-hidden="true"
            className="
              absolute
              left-[10%]
              right-[10%]
              bottom-[0px]
              hidden
              border-t
              border-dashed
              border-[#CDB8E8]/40
              lg:block
            "
          />

          <div
            className="
              grid
              grid-cols-1
              gap-5
              sm:grid-cols-2
              lg:grid-cols-5
              lg:gap-0
            "
          >
            {processSteps.map((step, index) => (
              <ProcessCard
                key={step.number}
                step={step}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Bottom Text */}
        <div
          className="
            mx-auto
            mt-10
            max-w-2xl
            text-center
            sm:mt-12
          "
        >
          <p className="text-xs leading-6 text-white/45 sm:text-sm">
            Have a dental concern but not sure what treatment you need?
          </p>

          <p
            className="
              mt-1
              text-sm
              font-medium
              text-[#CDB8E8]
              sm:text-base
            "
          >
            Start with a consultation. We&apos;ll help you understand
            your options.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Process;
