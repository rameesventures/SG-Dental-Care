
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Smile,
  Stethoscope,
  Heart,
  ShieldCheck,
  X,
  MessageCircle,
  Activity,
  ClipboardCheck,
} from "lucide-react";

// ======================================================
// SMOOTH SCROLL ANIMATIONS
// ======================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 42,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -38 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 38 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.08,
    },
  },
};

const scrollViewport = {
  once: false,
  amount: 0.15,
};

// ======================================================
// SERVICES
// ======================================================

const services = [
  {
    id: "root-canal-treatment",
    number: "01",
    title: "Root Canal Treatment",
    shortDescription:
      "Care for an infected or damaged tooth, with the aim of preserving your natural tooth where appropriate.",
    fullDescription:
      "Root canal treatment is a dental procedure used to treat infection or damage inside a tooth. The dentist assesses the tooth and explains whether root canal treatment may be suitable. The aim is to address the affected tissue and help preserve the natural tooth when possible.",
    whatToExpect: [
      "Discussion about your tooth pain or dental concerns.",
      "Examination of the affected tooth.",
      "Assessment to understand whether root canal treatment is appropriate.",
      "Explanation of the procedure and follow-up care.",
    ],
    icon: Stethoscope,
  },
  {
    id: "braces-teeth-alignment",
    number: "02",
    title: "Braces & Teeth Alignment",
    shortDescription:
      "Dental guidance for tooth alignment, spacing, bite concerns and your smile goals.",
    fullDescription:
      "Braces and orthodontic care focus on improving the alignment of teeth and the way the upper and lower teeth meet. A dental assessment helps understand your alignment concerns and discuss suitable orthodontic options based on your individual needs.",
    whatToExpect: [
      "Discussion about your tooth alignment and smile concerns.",
      "Assessment of your teeth and bite.",
      "Explanation of possible orthodontic treatment options.",
      "Discussion about the treatment process and follow-up requirements.",
    ],
    icon: Smile,
  },
  {
    id: "dental-cleaning",
    number: "03",
    title: "Dental Cleaning",
    shortDescription:
      "Professional teeth cleaning to remove plaque build-up and help maintain healthy teeth and gums.",
    fullDescription:
      "Dental cleaning focuses on removing plaque and hardened deposits that can accumulate on teeth. It supports everyday oral hygiene and gives the dentist an opportunity to assess your teeth and gums and offer guidance on maintaining good oral health.",
    whatToExpect: [
      "Discussion about your oral hygiene routine.",
      "Examination of your teeth and gums.",
      "Cleaning based on your dental needs.",
      "Guidance on maintaining oral hygiene at home.",
    ],
    icon: Sparkles,
  },
  {
    id: "tooth-filling",
    number: "04",
    title: "Tooth Filling",
    shortDescription:
      "Treatment for decayed or damaged teeth to restore the affected area where appropriate.",
    fullDescription:
      "A dental filling is used to restore a tooth affected by decay or certain types of damage. The dentist examines the affected tooth and discusses the suitable filling option based on the extent of the damage and your dental needs.",
    whatToExpect: [
      "Examination of the affected tooth.",
      "Assessment of the extent of decay or damage.",
      "Discussion about suitable filling options.",
      "Guidance about caring for the restored tooth.",
    ],
    icon: ShieldCheck,
  },
  {
    id: "wisdom-tooth-care",
    number: "05",
    title: "Wisdom Tooth Care",
    shortDescription:
      "Assessment and treatment planning for painful, impacted or problematic wisdom teeth.",
    fullDescription:
      "Wisdom teeth are the last molars to develop. Sometimes they may not have enough room to emerge properly, which can lead to discomfort or other dental concerns. An examination helps the dentist assess the tooth and discuss suitable care options.",
    whatToExpect: [
      "Discussion about pain or discomfort around the wisdom tooth.",
      "Examination of the affected area.",
      "Assessment of the wisdom tooth and surrounding teeth.",
      "Explanation of possible treatment and follow-up care.",
    ],
    icon: Heart,
  },
  {
    id: "gum-care",
    number: "06",
    title: "Gum Care",
    shortDescription:
      "Dental care for gum-related concerns such as bleeding, inflammation and gum discomfort.",
    fullDescription:
      "Gum care focuses on the health of the tissues that support your teeth. Bleeding, swelling or discomfort may be signs that your gums need attention. A dental assessment helps understand the concern and discuss appropriate oral care and treatment options.",
    whatToExpect: [
      "Discussion about bleeding, swelling or gum discomfort.",
      "Examination of your gums and oral hygiene.",
      "Assessment of possible gum-related concerns.",
      "Guidance about suitable care and daily oral hygiene.",
    ],
    icon: Activity,
  },
  {
    id: "general-dental-care",
    number: "07",
    title: "General Dental Care",
    shortDescription:
      "Guidance and care for common dental concerns with an individualised approach.",
    fullDescription:
      "General dental care involves assessing common concerns affecting your teeth, gums and overall oral health. A consultation provides an opportunity to discuss symptoms, understand your dental needs and consider suitable next steps.",
    whatToExpect: [
      "Discussion about your dental concerns and symptoms.",
      "General examination of your oral health.",
      "Explanation of the dentist's assessment.",
      "Discussion about possible care and treatment options.",
    ],
    icon: ClipboardCheck,
  },
];

// ======================================================
// WHY CHOOSE US
// ======================================================

const carePoints = [
  {
    icon: Heart,
    title: "Patient-First Approach",
    description:
      "We listen to your concerns and give attention to your individual dental needs.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Guidance",
    description:
      "We help you understand your dental concerns and discuss possible care options.",
  },
  {
    icon: ClipboardCheck,
    title: "Thoughtful Planning",
    description:
      "We believe in explaining the treatment process before you make decisions.",
  },
];

// ======================================================
// PAGE
// ======================================================

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);

  // Close modal using Escape key
  useEffect(() => {
    if (!selectedService) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  return (
    <main className="overflow-hidden bg-[#FBF9FE] text-[#30243F]">

      {/* ==================================================
          HERO SECTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#FBF9FE] py-20 sm:py-24 lg:py-28">

        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124,77,204,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,77,204,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "46px 46px",
          }}
        />

        <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#CDB8E8]/25 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#7C4DCC]/10 blur-[120px]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative mx-auto max-w-4xl px-4 text-center sm:px-6"
        >
          <motion.div
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7C4DCC]/15 bg-[#F3EEFA] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7C4DCC]"
          >
            <Sparkles size={13} />
            Our Services
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold tracking-tight text-[#30243F] sm:text-5xl lg:text-6xl"
          >
            Dental Care For
            <span className="block bg-linear-to-r from-[#7C4DCC] to-[#B18AE8] bg-clip-text text-transparent">
              Every Smile.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#756A80] sm:text-base"
          >
            Explore the dental care services at SG Dental Care,
            Aruppukottai. From routine teeth cleaning to treatment
            consultations, we are here to help you understand your
            dental needs and available care options.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#30243F] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#7C4DCC] hover:shadow-lg"
            >
              Book Appointment
              <ArrowUpRight size={16} />
            </Link>

            <a
              href="https://wa.me/919114269114?text=Hello%20SG%20Dental%20Care%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#7C4DCC] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6840B0] hover:shadow-lg"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-[#756A80]"
          >
            <span className="h-2 w-2 rounded-full bg-[#7C4DCC]" />
            Serving patients in Aruppukottai, Tamil Nadu
          </motion.div>
        </motion.div>
      </section>

      {/* ==================================================
          SERVICES GRID
      ================================================== */}

      <section
        id="all-services"
        className="relative py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#F3EEFA] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#7C4DCC]">
                Our Dental Services
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#30243F] sm:text-4xl">
                Thoughtful Care,
                <span className="block bg-linear-to-r from-[#7C4DCC] to-[#B18AE8] bg-clip-text text-transparent">
                  For Your Dental Needs.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#756A80]">
                Discover our dental care services. Select a service
                to learn more about what it involves and what you
                can expect during your visit.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#E8DFF0] bg-white px-5 py-3 text-xs font-semibold text-[#30243F] shadow-sm transition-all hover:border-[#7C4DCC] hover:text-[#7C4DCC]"
            >
              Book a Consultation
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* SERVICE CARDS
              ENTIRE CARD CLICKABLE
              REPEATING SCROLL ANIMATION
          */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.id}
                  variants={fadeUp}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${service.title} details`}
                  onClick={() => setSelectedService(service)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      setSelectedService(service);
                    }
                  }}
                  className="group flex h-full cursor-pointer flex-col rounded-3xl border border-[#E8DFF0] bg-white p-6 shadow-[0_8px_30px_rgba(48,36,63,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8] hover:shadow-[0_20px_45px_rgba(124,77,204,0.11)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C4DCC] sm:p-7"
                >
                  {/* ICON & NUMBER */}

                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#7C4DCC] to-[#B18AE8] text-white shadow-md shadow-[#7C4DCC]/15 transition-transform duration-500 group-hover:scale-110">
                      <Icon size={23} />
                    </div>

                    <span className="text-xs font-bold tracking-[0.15em] text-[#B18AE8]">
                      {service.number}
                    </span>
                  </div>

                  {/* SERVICE TITLE */}

                  <h3 className="mt-7 text-xl font-bold text-[#30243F] transition-colors group-hover:text-[#7C4DCC]">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="mt-3 flex-1 text-sm leading-7 text-[#756A80]">
                    {service.shortDescription}
                  </p>

                  {/* READ MORE INDICATOR ONLY */}

                  <div className="mt-7 inline-flex w-fit items-center gap-2 border-t border-[#E8DFF0] pt-5 text-sm font-bold text-[#7C4DCC] transition-all duration-300 group-hover:gap-3">
                    Learn More
                    <ArrowRight size={16} />
                  </div>

                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          WHY CHOOSE OUR CARE
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#2A2033] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(205,184,232,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(205,184,232,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#7C4DCC]/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#CDB8E8]">
              The SG Dental Care Difference
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Care That Starts With You.
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
              We believe every dental visit should begin with
              understanding, communication and thoughtful guidance.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="grid gap-5 md:grid-cols-3"
          >
            {carePoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  key={point.title}
                  variants={fadeUp}
                  className="rounded-3xl border border-white/10 bg-white/5.5 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8]/40 hover:bg-white/8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CDB8E8]/15 text-[#CDB8E8]">
                    <Icon size={26} />
                  </div>

                  <span className="mt-7 block text-[10px] font-bold tracking-[0.18em] text-[#CDB8E8]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {point.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          HOW TO GET STARTED
      ================================================== */}

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="mb-12 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C4DCC]">
              Getting Started
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#30243F] sm:text-4xl">
              Your Dental Visit, Made Simple.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#756A80]">
              A simple way to begin your dental care journey with us.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="grid gap-5 md:grid-cols-3"
          >
            {[
              {
                number: "01",
                title: "Get in Touch",
                description:
                  "Contact us to discuss your dental concern or appointment requirements.",
                icon: MessageCircle,
              },
              {
                number: "02",
                title: "Meet the Dentist",
                description:
                  "Share your concerns and understand your dental care needs.",
                icon: Stethoscope,
              },
              {
                number: "03",
                title: "Understand Your Options",
                description:
                  "Discuss suitable next steps and plan your care with guidance.",
                icon: CheckCircle2,
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="relative rounded-3xl border border-[#E8DFF0] bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#A98AD6]">
                      STEP {step.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EEFA] text-[#7C4DCC]">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-[#30243F]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#756A80]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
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
            backgroundSize: "44px 44px",
          }}
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className="relative mx-auto max-w-3xl px-4 text-center sm:px-6"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#7C4DCC] shadow-sm">
            <Smile size={30} />
          </div>

          <h2 className="mt-7 text-3xl font-bold leading-tight text-[#30243F] sm:text-4xl">
            Have a Dental Concern?
            <span className="mt-1 block bg-linear-to-r from-[#7C4DCC] to-[#B18AE8] bg-clip-text text-transparent">
              Let's Talk About It.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#756A80] sm:text-base">
            Get in touch with SG Dental Care to discuss your
            dental needs and plan your visit.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#7C4DCC] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6840B0] hover:shadow-lg"
            >
              Book an Appointment
              <ArrowUpRight size={17} />
            </Link>

            <a
              href="https://wa.me/919114269114?text=Hello%20SG%20Dental%20Care%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#7C4DCC]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#7C4DCC] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C4DCC] hover:shadow-lg"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>

      {/* ==================================================
          SERVICE DETAILS MODAL
      ================================================== */}

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-[#1C1424]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 1, 1],
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E8DFF0] bg-[#FBF9FE] shadow-2xl"
            >

              {/* MODAL HEADER */}

              <div className="relative overflow-hidden bg-[#2A2033] px-6 py-8 sm:px-9 sm:py-10">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(205,184,232,0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(205,184,232,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: "38px 38px",
                  }}
                />

                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X size={19} />
                </button>

                <div className="relative">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CDB8E8]/15 text-[#CDB8E8]">
                    <selectedService.icon size={27} />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#CDB8E8]">
                    SG Dental Care · Our Services
                  </span>

                  <h2
                    id="service-modal-title"
                    className="mt-3 max-w-lg text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedService.title}
                  </h2>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-white/65">
                    {selectedService.shortDescription}
                  </p>
                </div>
              </div>

              {/* MODAL BODY */}

              <div className="max-h-[55vh] overflow-y-auto px-6 py-7 sm:px-9 sm:py-8">
                <h3 className="text-lg font-bold text-[#30243F]">
                  About This Treatment
                </h3>

                <p className="mt-3 text-sm leading-8 text-[#756A80]">
                  {selectedService.fullDescription}
                </p>

                <div className="my-7 h-px bg-[#E8DFF0]" />

                <h3 className="text-lg font-bold text-[#30243F]">
                  What to Expect
                </h3>

                <div className="mt-5 space-y-4">
                  {selectedService.whatToExpect.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-[#7C4DCC]"
                      />

                      <p className="text-sm leading-6 text-[#756A80]">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl border border-[#E8DFF0] bg-[#F3EEFA] p-4">
                  <p className="text-xs leading-6 text-[#756A80]">
                    The appropriate treatment depends on your individual
                    dental assessment. Please consult the dentist to
                    understand the options suitable for your needs.
                  </p>
                </div>

                {/* MODAL CTA */}

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${selectedService.id}`}
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#7C4DCC] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#6840B0]"
                  >
                    Book an Appointment
                    <ArrowUpRight size={16} />
                  </Link>

                  <a
                    href={`https://wa.me/919114269114?text=${encodeURIComponent(
                      `Hello SG Dental Care, I would like to know more about ${selectedService.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8DFF0] bg-white px-6 py-3 text-sm font-semibold text-[#7C4DCC] transition-all hover:border-[#7C4DCC]"
                  >
                    <MessageCircle size={16} />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
