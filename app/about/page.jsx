
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Smile,
  Stethoscope,
  CheckCircle2,
  Target,
  Eye,
  Users,
  CalendarDays,
  Phone,
  MapPin,
  Clock,
  Award,
  Activity,
} from "lucide-react";

// ======================================================
// ANIMATIONS
// ======================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -40,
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
    x: 40,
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

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// ======================================================
// CLINIC INFORMATION
// ======================================================

const clinicValues = [
  {
    icon: Heart,
    title: "Patient-First Care",
    description:
      "We value every patient's concerns and aim to make each dental visit a comfortable and supportive experience.",
  },
  {
    icon: ShieldCheck,
    title: "Care You Can Trust",
    description:
      "We believe in clear communication, thoughtful guidance and helping patients understand their dental care.",
  },
  {
    icon: Sparkles,
    title: "Personalised Attention",
    description:
      "Every smile is different. We focus on understanding individual dental needs before discussing suitable care.",
  },
  {
    icon: Smile,
    title: "Healthy Smiles",
    description:
      "Our aim is to encourage good oral health habits and support patients in caring for their smiles.",
  },
];

const services = [
  {
    number: "01",
    icon: Sparkles,
    title: "Teeth Cleaning",
    description:
      "Professional cleaning care to support good oral hygiene and help maintain healthy teeth and gums.",
  },
  {
    number: "02",
    icon: Stethoscope,
    title: "Wisdom Tooth Removal",
    description:
      "Dental assessment and appropriate care for wisdom tooth concerns.",
  },
  {
    number: "03",
    icon: Smile,
    title: "Orthodontic Care",
    description:
      "Dental guidance and care options for patients looking to improve tooth alignment.",
  },
  {
    number: "04",
    icon: Heart,
    title: "Dental Consultation",
    description:
      "Discuss your dental concerns and understand possible treatment options with the dentist.",
  },
];

// ======================================================
// PAGE
// ======================================================

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#FBF9FE] text-[#30243F]">

      {/* ==================================================
          HERO SECTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#2A2033] py-24 sm:py-28 lg:py-32">

        {/* GRID BACKGROUND */}

        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(205,184,232,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(205,184,232,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* GLOW */}

        <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-[#7C4DCC]/25 blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#CDB8E8]/15 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl"
          >

            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CDB8E8]/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#CDB8E8]"
            >
              <Heart size={14} />
              About SG Dental Care
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl"
            >
              Caring For Smiles.

              <br />

              <span className="bg-linear-to-r from-white via-[#CDB8E8] to-[#A77BE0] bg-clip-text text-transparent">
                Building Confidence.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg"
            >
              Welcome to SG Dental Care, Aruppukottai. We believe dental
              care begins with understanding people, listening to their
              concerns and helping them make informed decisions about
              their oral health.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#CDB8E8] px-7 py-3.5 text-sm font-semibold text-[#30243F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                Book an Appointment
                <ArrowUpRight size={17} />
              </Link>

              <a
                href="#our-story"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#CDB8E8] hover:bg-white/10"
              >
                Discover Our Story
                <ArrowRight size={17} />
              </a>

            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* ==================================================
          ABOUT OUR CLINIC
      ================================================== */}

      <section
        id="our-story"
        className="relative py-20 sm:py-24"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          {/* CLINIC IMAGE */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >

            <div className="relative mx-auto max-w-135">

              <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[40px] border-l-2 border-t-2 border-[#CDB8E8]" />

              <div className="relative aspect-4/5 overflow-hidden rounded-[32px] bg-[#F3EEFA]">

                <Image
                  src="/about/clinic-image.jpg"
                  alt="SG Dental Care founder Dr. S. Gayathri"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 540px"
                  className="object-cover"
                />

              </div>

              <div className="absolute -bottom-6 -right-3 max-w-57.5 rounded-2xl border border-[#E8DFF0] bg-white p-5 shadow-xl sm:-right-7">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3EEFA] text-[#7C4DCC]">
                    <Heart size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#30243F]">
                      Patient First
                    </p>
                    <p className="mt-1 text-xs text-[#756A80]">
                      Our approach to care
                    </p>
                  </div>

                </div>

              </div>

              <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-bl-[40px] border-b-2 border-l-2 border-[#CDB8E8]" />

            </div>

          </motion.div>

          {/* ABOUT CONTENT */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7C4DCC]/15 bg-[#F3EEFA] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7C4DCC]">
              <Activity size={14} />
              Who We Are
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#30243F] sm:text-4xl lg:text-5xl">
              A Dental Clinic Built Around

              <span className="mt-1 block bg-linear-to-r from-[#7C4DCC] to-[#B18AE8] bg-clip-text text-transparent">
                Your Smile.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#756A80] sm:text-base">
              SG Dental Care is a dental clinic in Aruppukottai,
              Tamil Nadu, founded by Dr. S. Gayathri, BDS.
              Our focus is on understanding each patient's dental
              concerns and providing guidance that helps them feel
              informed and comfortable throughout their care journey.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#756A80] sm:text-base">
              We believe a good dental experience starts with listening.
              From routine dental care to treatment-related consultations,
              we aim to make every interaction clear, considerate and
              centred around the patient's needs.
            </p>

            {/* KEY POINTS */}

            <div className="mt-8 space-y-4">

              {[
                "Patient-focused dental care",
                "Clear communication and treatment guidance",
                "Attention to individual dental needs",
                "A welcoming dental care experience",
              ].map((point) => (

                <div
                  key={point}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#7C4DCC]"
                  />

                  <p className="text-sm font-medium text-[#30243F]">
                    {point}
                  </p>

                </div>

              ))}

            </div>

          </motion.div>

        </div>

      </section>

      {/* ==================================================
          MISSION & VISION
      ================================================== */}

      <section className="relative overflow-hidden bg-[#2A2033] py-20 sm:py-24">

        {/* GRID BACKGROUND */}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(205,184,232,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(205,184,232,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#CDB8E8]">
              What Guides Us
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Our Mission & Vision
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
              The values that shape our approach to dental care.
            </p>

          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-2"
          >

            {/* MISSION */}

            <motion.div
              variants={fadeUp}
              className="rounded-3xl border border-white/10 bg-white/6 p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8]/40 sm:p-10"
            >

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CDB8E8]/15 text-[#CDB8E8]">
                <Target size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Our Mission
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
                To make dental care a more understandable and comfortable
                experience by listening to patients, explaining their
                options and supporting informed decisions about oral health.
              </p>

            </motion.div>

            {/* VISION */}

            <motion.div
              variants={fadeUp}
              className="rounded-3xl border border-white/10 bg-white/6 p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8]/40 sm:p-10"
            >

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CDB8E8]/15 text-[#CDB8E8]">
                <Eye size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Our Vision
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
                To be a trusted dental care destination in our community,
                where people feel welcomed, respected and confident in
                taking care of their smiles.
              </p>

            </motion.div>

          </motion.div>

        </div>

      </section>

    
      {/* ==================================================
          OUR VALUES
      ================================================== */}

      <section className="relative overflow-hidden bg-[#F3EEFA] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124,77,204,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,77,204,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C4DCC]">
              What Matters To Us
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#30243F] sm:text-4xl">
              The Values Behind Our Care
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#756A80] sm:text-base">
              Every patient interaction is guided by the values
              we believe make dental care a better experience.
            </p>

          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >

            {clinicValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  variants={fadeUp}
                  className="group rounded-3xl border border-[#E8DFF0] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8] hover:shadow-[0_20px_45px_rgba(124,77,204,0.10)]"
                >

                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EEFA] text-[#7C4DCC] transition-all duration-300 group-hover:bg-[#7C4DCC] group-hover:text-white">

                    <Icon size={26} />

                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A98AD6]">
                    VALUE 0{index + 1}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-[#30243F]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#756A80]">
                    {value.description}
                  </p>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>

      {/* ==================================================
          OUR DENTAL SERVICES
      ================================================== */}

      <section className="relative py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
          >

            <div className="max-w-2xl">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C4DCC]">
                What We Offer
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#30243F] sm:text-4xl">
                Dental Care For Your Needs.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#756A80] sm:text-base">
                Explore the dental care services available at
                SG Dental Care.
              </p>

            </div>

            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#7C4DCC] transition-colors hover:text-[#30243F]"
            >
              Explore All Services
              <ArrowUpRight size={17} />
            </Link>

          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  variants={fadeUp}
                  className="group rounded-3xl border border-[#E8DFF0] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8] hover:shadow-[0_20px_50px_rgba(124,77,204,0.10)]"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs font-bold tracking-widest text-[#A98AD6]">
                      {service.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EEFA] text-[#7C4DCC] transition-all duration-300 group-hover:bg-[#7C4DCC] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                  </div>

                  <h3 className="mt-8 text-lg font-bold text-[#30243F]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#756A80]">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#7C4DCC] transition-all group-hover:gap-3"
                  >
                    Enquire Now
                    <ArrowRight size={14} />
                  </Link>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>

      {/* ==================================================
          PATIENT GALLERY
      ================================================== */}

      <section className="relative overflow-hidden bg-[#2A2033] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(205,184,232,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(205,184,232,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 text-center"
          >

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#CDB8E8]">
              A Glimpse Of Our Journey
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Moments At SG Dental Care
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              A look at some moments from our dental care journey.
            </p>

          </motion.div>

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
                className={`group relative overflow-hidden rounded-2xl bg-white/10 ${
                  index === 0 || index === 3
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

      </section>

      {/* ==================================================
          LOCATION & CONTACT
      ================================================== */}

      <section className="relative py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-8 rounded-[32px] border border-[#E8DFF0] bg-white p-7 shadow-sm md:grid-cols-2 md:items-center md:p-12"
          >

            <div>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C4DCC]">
                Visit Our Clinic
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#30243F] sm:text-4xl">
                Let's Take The Next Step Towards Your Smile.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#756A80] sm:text-base">
                Have a dental concern or want to know more about
                our services? Get in touch with SG Dental Care
                and plan your visit.
              </p>

              <div className="mt-7 space-y-4">

                <div className="flex items-center gap-3">
                  <MapPin size={19} className="shrink-0 text-[#7C4DCC]" />
                  <span className="text-sm text-[#756A80]">
                    Aruppukottai, Tamil Nadu, India
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={19} className="shrink-0 text-[#7C4DCC]" />
                  <a
                    href="tel:+919114269114"
                    className="text-sm text-[#756A80] hover:text-[#7C4DCC]"
                  >
                    +91 9114 26 9114
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock size={19} className="shrink-0 text-[#7C4DCC]" />
                  <span className="text-sm text-[#756A80]">
                    Monday – Saturday
                  </span>
                </div>

              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7C4DCC] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6840B0] hover:shadow-lg"
              >
                Contact Us
                <ArrowUpRight size={17} />
              </Link>

            </div>

            {/* MAP */}

            <div className="relative h-75 overflow-hidden rounded-2xl border border-[#E8DFF0] bg-[#F3EEFA] sm:h-95">

              <iframe
                title="SG Dental Care Location"
                src="https://maps.google.com/maps?q=SG%20Dental%20Care%20Aruppukottai%20Tamil%20Nadu&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </motion.div>

        </div>

      </section>

      {/* ==================================================
          FINAL CTA
      ================================================== */}

      <section className="relative overflow-hidden bg-[#F3EEFA] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124,77,204,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,77,204,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto max-w-4xl px-4 text-center sm:px-6"
        >

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#7C4DCC] shadow-sm">
            <Smile size={31} />
          </div>

          <h2 className="mt-7 text-3xl font-bold leading-tight text-[#30243F] sm:text-4xl lg:text-5xl">
            Your Smile Deserves

            <span className="block bg-linear-to-r from-[#7C4DCC] to-[#B18AE8] bg-clip-text text-transparent">
              Thoughtful Care.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#756A80] sm:text-base">
            Whether you have a dental concern or simply want
            to understand your oral health better, SG Dental Care
            is here to help you take the next step.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7C4DCC] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#7C4DCC]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#6840B0]"
          >
            Schedule Your Visit
            <ArrowUpRight size={18} />
          </Link>

        </motion.div>

      </section>

    </main>
  );
}
