
"use client";

import React from "react";
import Image from "next/image";
import {
  HeartHandshake,
  ShieldCheck,
  ClipboardCheck,
  Sparkles,
  ArrowUpRight,
  Stethoscope,
  Award,
  Smile,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

// Scroll animation variants
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Original stats
const stats = [
  {
    value: "4,500+",
    title: "Happy Patients",
    description: "Patients cared for",
  },
  {
    value: "10+",
    title: "Years of Experience",
    description: "Dental practice experience",
  },
  {
    value: "1",
    title: "Complete Care",
    description: "A personalised approach to dental care",
  },
];

// Doctor orbit badges
const orbitBadges = [
  {
    label: "BDS Qualified",
    icon: Award,
    position: "left-[0%] top-[12%]",
  },
  {
    label: "Dentist",
    icon: Stethoscope,
    position: "right-[-2%] top-[27%]",
  },
  {
    label: "Patient Care",
    icon: HeartHandshake,
    position: "left-[-3%] bottom-[24%]",
  },
  {
    label: "Orthodontic Care",
    icon: Smile,
    position: "right-[-3%] bottom-[12%]",
  },
];

// Doctor's approach
const values = [
  {
    icon: HeartHandshake,
    title: "Patient-First Care",
    description:
      "Every consultation begins by understanding the patient's concerns, expectations and comfort.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear Treatment Planning",
    description:
      "Dental conditions and available treatment options are explained clearly to support informed decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Care You Can Trust",
    description:
      "A focus on responsible treatment, clear communication and attention to individual dental needs.",
  },
];

// Original patient gallery
const gallery = [
  {
    src: "/patients/patient1.jpeg",
    alt: "Patient consultation with the dentist",
  },
  {
    src: "/patients/patient2.jpeg",
    alt: "Patient receiving dental treatment",
  },
  {
    src: "/patients/patient3.jpeg",
    alt: "Dental care experience",
  },
  {
    src: "/patients/patient4.jpeg",
    alt: "Patient care at SG Dental Care",
  },
];

const About = () => {
  return (
    <section className="w-full overflow-hidden bg-white">

      {/* =========================================
          DOCTOR INTRODUCTION
      ========================================= */}

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* LEFT - DOCTOR IMAGE */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mx-auto flex w-full max-w-130 items-center justify-center py-12"
          >

            {/* Outer Decorative Circle */}

            <div
              className="
                absolute
                h-77.5 w-77.5
                rounded-full
                border border-dashed border-[#DCC9EF]
                sm:h-102.5 sm:w-102.5
                lg:h-112.5 lg:w-112.5
              "
            />

            {/* Rotating Ring */}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                h-77.5 w-77.5
                rounded-full
                border border-[#E8DFF0]
                sm:h-102.5 sm:w-102.5
                lg:h-112.5 lg:w-112.5
              "
            >
              <div className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C4DCC] shadow-[0_0_15px_rgba(124,77,204,0.5)]" />

              <div className="absolute bottom-[12%] right-[8%] size-2.5 rounded-full bg-[#CDB8E8]" />

              <div className="absolute left-[8%] top-[25%] size-2 rounded-full bg-[#B997D8]" />
            </motion.div>

            {/* Rotating Badge Orbit */}

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                h-77.5 w-77.5
                sm:h-102.5 sm:w-102.5
                lg:h-112.5 lg:w-112.5
              "
            >
              {orbitBadges.map((badge) => {
                const Icon = badge.icon;

                return (
                  <div
                    key={badge.label}
                    className={`absolute ${badge.position}`}
                  >
                    {/* Keep badge text upright */}

                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 35,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="
                        flex items-center gap-1.5
                        whitespace-nowrap
                        rounded-full
                        border border-[#E8DFF0]
                        bg-white
                        px-2.5 py-2
                        shadow-[0_8px_25px_rgba(109,63,169,0.12)]
                        sm:gap-2 sm:px-4 sm:py-2.5
                      "
                    >
                      <Icon className="size-3.5 shrink-0 text-[#7C4DCC] sm:size-4" />

                      <span className="text-[9px] font-semibold text-[#30243F] sm:text-xs">
                        {badge.label}
                      </span>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Doctor Image */}

            <div
              className="
                relative z-10
                h-62.5 w-62.5
                overflow-hidden
                rounded-full
                border-[7px] border-white
                bg-[#F3EEFA]
                shadow-[0_20px_65px_rgba(109,63,169,0.18)]
                sm:h-82.5 sm:w-82.5
                lg:h-87.5 lg:w-87.5
              "
            >
              <Image
                src="/about/doctor-image5.png"
                alt="Dr. S. Gayathri, BDS"
                fill
                priority
                sizes="(max-width: 640px) 250px, 350px"
                className="object-cover"
              />
            </div>

            {/* Doctor Role Badge */}

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="
                absolute bottom-1 left-1/2 z-20
                -translate-x-1/2
                whitespace-nowrap
                rounded-full
                border border-[#E8DFF0]
                bg-white
                px-5 py-2.5
                shadow-[0_10px_30px_rgba(109,63,169,0.13)]
              "
            >
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#7C4DCC]" />

                <span className="text-xs font-semibold text-[#30243F]">
                  Dentist · BDS
                </span>
              </div>
            </motion.div>

          </motion.div>

          {/* RIGHT - DOCTOR DETAILS */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col"
          >

            <motion.p
              variants={fadeUp}
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7C4DCC] sm:text-xs"
            >
              Meet Your Dentist
            </motion.p>

            {/* Doctor Name */}

            <motion.h1
              variants={fadeUp}
              className="
                mt-4
                font-heading
                text-3xl
                font-semibold
                leading-tight
                tracking-tight
                text-[#30243F]
                sm:text-4xl
                lg:text-5xl
              "
            >
              Dr. S. Gayathri
            </motion.h1>

            {/* Qualification */}

            <motion.div
              variants={fadeUp}
              className="mt-4 flex items-center gap-3"
            >
              <span className="rounded-full bg-[#F3EEFA] px-4 py-1.5 text-sm font-semibold text-[#7C4DCC]">
                BDS
              </span>

              <span className="text-sm text-[#756A80]">
                Dentist
              </span>
            </motion.div>

            {/* Doctor Description */}

            <motion.div
              variants={staggerContainer}
              className="mt-7 space-y-4"
            >
              <motion.p
                variants={fadeUp}
                className="text-sm leading-7 text-[#756A80] sm:text-[15px]"
              >
                Meet Dr. S. Gayathri, a BDS-qualified dentist who
                believes every patient deserves individual attention,
                understanding and comfortable dental care.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-sm leading-7 text-[#756A80] sm:text-[15px]"
              >
                Her approach focuses on understanding each patient's
                dental concerns, explaining treatment options clearly
                and helping them feel confident about their dental care.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-sm leading-7 text-[#756A80] sm:text-[15px]"
              >
                Her areas of dental care include teeth cleaning,
                wisdom tooth removal and orthodontic care, with
                attention to each patient's individual needs.
              </motion.p>
            </motion.div>

            {/* Doctor Highlight */}

            <motion.div
              variants={fadeUp}
              className="
                mt-7
                rounded-2xl
                border border-[#E8DFF0]
                bg-[#FBF9FE]
                p-5
              "
            >
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EEFA] text-[#7C4DCC]">
                  <Sparkles className="size-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold leading-6 text-[#30243F]">
                    Every smile deserves understanding, attention and care.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#756A80]">
                    A patient-focused approach to every dental visit.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Appointment CTA */}

            <motion.div variants={fadeUp}>
              <Link
                href="/contact"
                className="
                  mt-8
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[#7C4DCC]
                  px-6 py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-[0_8px_25px_rgba(124,77,204,0.2)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#693BB7]
                "
              >
                Book an Appointment
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>

          </motion.div>
        </div>

        {/* =========================================
            ORIGINAL STATS SECTION
        ========================================= */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mt-14
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-3
          "
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.title}
              variants={fadeUp}
              className="
                rounded-xl
                border
                border-[#E8DFF0]
                bg-[#FBF9FE]
                px-5
                py-5
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#D8C6EA]
                hover:bg-white
                hover:shadow-[0_12px_35px_rgba(109,63,169,0.08)]
              "
            >
              <p className="font-heading text-2xl font-bold tracking-tight text-[#30243F] sm:text-3xl">
                {stat.value}
              </p>

              <p className="mt-1 text-sm font-semibold text-[#7C4DCC]">
                {stat.title}
              </p>

              <p className="mt-1 text-xs text-[#756A80]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* =========================================
          PATIENT GALLERY
      ========================================= */}

      <div className="border-y border-[#EEE8F2] bg-[#FBF9FE]">

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">

          {/* Gallery Heading */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={fadeUp}
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7C4DCC] sm:text-xs"
            >
              Patient Care Gallery
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="
                mt-3
                max-w-4xl
                font-heading
                text-2xl
                font-semibold
                leading-tight
                tracking-tight
                text-[#30243F]
                sm:text-3xl
                lg:text-4xl
              "
            >
              Every patient matters —
              <span className="text-[#7C4DCC]">
                {" "}
                every smile tells a story.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-2xl text-sm leading-6 text-[#756A80]"
            >
              A glimpse into patient consultations, dental treatments
              and the care experience guided by Dr. S. Gayathri.
            </motion.p>
          </motion.div>

          {/* Patient Gallery Images */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >

            {[
              "/patients/patient1.jpeg",
              "/patients/patient2.jpeg",
              "/patients/patient3.jpeg",
              "/patients/Patient4.jpeg",
            ].map((image, index) => (

              <motion.div
                key={image}
                variants={fadeUp}
                className={`group relative overflow-hidden rounded-2xl bg-white/10 ${index === 0 || index === 3
                  ? "aspect-4/5"
                  : "aspect-4/5"
                  }`}
              >

                <Image
                  src={image}
                  alt={`SG Dental Care gallery ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

              </motion.div>

            ))}

          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default About;
