"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="
        relative isolate
        flex min-h-[85svh]
        items-center justify-center
        overflow-hidden
        bg-[#EDE4F7]
        px-5 py-20
        text-center
        sm:min-h-[90svh]
        shadow-2xl
      "
    >
      {/* =========================
          BACKGROUND IMAGE
      ========================= */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-20
          bg-cover
          bg-center
        "
        style={{
          backgroundImage: "url('/hero-image/hero4.png')",
        }}
      />

      {/* =========================
          SOFT BRAND OVERLAY
      ========================= */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          bg-linear-to-br
          from-[#DCC8F0]/45
          via-[#F7F2FC]/10
          to-[#BFA5DE]/35
        "
      />

      {/* =========================
          HERO CONTENT
      ========================= */}
      <div
        className="
          mx-auto
          flex w-full max-w-4xl
          flex-col
          items-center
          text-center
        "
      >
        {/* =========================
            EYEBROW
        ========================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            mb-6
            inline-flex
            items-center
            gap-2
            rounded-full
            border border-white/60
            bg-white/35
            px-4 py-2
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.20em]
            text-[#3B1356]
            shadow-[0_8px_30px_rgba(109,63,169,0.08)]
            backdrop-blur-md
            sm:text-xs
          "
        >
          <span
            className="
              h-1.5 w-1.5
              rounded-full
              bg-[#7C4DCC]
              shadow-[0_0_10px_rgba(124,77,204,0.5)]
            "
          />

          4,700+ Happy Patients · 5.0★ Rated
        </motion.div>

        {/* =========================
            MAIN HEADING
        ========================= */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.1,
          }}
          className="
            max-w-4xl
            font-heading
            text-5xl
            font-semibold
            leading-[1.02]
            tracking-[-0.035em]
            text-[#3B1356]
            drop-shadow-[0_3px_18px_rgba(48,36,63,0.10)]
            sm:text-6xl
            md:text-7xl
            lg:text-8xl
          "
        >
          Your Smile Deserves

          <span
            className="
              mt-2
              block
              italic
              text-white
              drop-shadow-[0_3px_18px_rgba(48,36,63,0.18)]
            "
          >
            Exceptional Care.
          </span>
        </motion.h1>

        {/* =========================
            CLINIC INTRO
        ========================= */}
        <motion.p
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="
            mt-6
            max-w-3xl
            text-base
            font-semibold
            leading-7
            text-[#3B1356]
            drop-shadow-[0_2px_12px_rgba(48,36,63,0.12)]
            sm:text-lg
          "
        >
          S G Dental Care – Trusted Dental Care in Aruppukottai.
        </motion.p>

        {/* =========================
            DESCRIPTION
        ========================= */}
        <motion.p
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.25,
          }}
          className="
            mt-4
            max-w-3xl
            text-sm
            font-medium
            leading-7
            text-[#3B1356]/90
            drop-shadow-[0_2px_12px_rgba(48,36,63,0.10)]
            sm:text-base
            sm:leading-8
          "
        >
          Looking for a dental clinic in Aruppukottai? S G Dental Care
          provides personalised treatment plans with clear guidance,
          braces expertise, affordable pricing, flexible EMI options
          and complete dental care — all in a comfortable,
          patient-focused environment.
        </motion.p>

        {/* =========================
            CTA BUTTONS
        ========================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="
            mt-8
            flex
            w-full
            flex-col
            items-center
            justify-center
            gap-3
            sm:w-auto
            sm:flex-row
          "
        >
          {/* =========================
              BOOK APPOINTMENT
          ========================= */}
          <motion.a
            href="https://wa.me/919114269114"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: 0.98,
            }}
            className="
              inline-flex
              min-h-12
              w-full
              items-center
              justify-center
              gap-3
              rounded-xl
              bg-[#25D366]
              px-7 py-3
              text-sm
              font-semibold
              text-white
              shadow-[0_10px_30px_rgba(37,211,102,0.22)]
              transition-all
              duration-300
              hover:bg-[#128C7E]
              hover:shadow-[0_12px_35px_rgba(37,211,102,0.28)]
              sm:w-auto
            "
          >
            <FaWhatsapp className="size-5" />

            Book Your Appointment
          </motion.a>

          {/* =========================
              EXPLORE SERVICES
          ========================= */}
          <Link
            href="/services"
            className="
              inline-flex
              min-h-12
              w-full
              items-center
              justify-center
              rounded-xl
              border
              border-white/80
              bg-white/20
              px-7 py-3
              text-sm
              font-semibold
              text-[#30243F]
              shadow-[0_8px_25px_rgba(48,36,63,0.08)]
              backdrop-blur-md
              transition-all
              duration-300
              hover:border-white
              hover:bg-white
              hover:text-[#30243F]
              sm:w-auto
            "
          >
            Explore Our Services
          </Link>
        </motion.div>

        {/* =========================
            TRUST POINTS
        ========================= */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.6,
            delay: 0.4,
          }}
          className="
            mt-9
            flex
            flex-wrap
            items-center
            justify-center
            gap-x-5
            gap-y-3
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.14em]
            text-[#3B1356]/80
            sm:gap-x-7
            sm:text-xs
          "
        >
          <span>
            Personalized Care
          </span>

          <span className="text-[#7C4DCC]">
            ✦
          </span>

          <span>
            Modern Dentistry
          </span>

          <span className="text-[#7C4DCC]">
            ✦
          </span>

          <span>
            Comfort First
          </span>
        </motion.div>
      </div>
    </section>
  );
}