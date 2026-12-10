
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Navigation,
} from "lucide-react";

const WHATSAPP_NUMBER = "919114269114";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Address",
    description: "Aruppukottai, Tamil Nadu, India",
  },
  {
    icon: Phone,
    title: "Phone & WhatsApp",
    description: "+91 94454 41189",
  },
  {
    icon: Clock,
    title: "Working Hours",
    description: "Monday – Saturday",
    subDescription: "Contact us to confirm appointment availability",
  },
];

const treatments = [
  "Root Canal Treatment",
  "Braces & Teeth Alignment",
  "Dental Cleaning",
  "Tooth Filling",
  "Wisdom Tooth Care",
  "Gum Care",
  "General Dental Care",
  "Other",
];

// Scroll animation
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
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

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const scrollViewport = {
  once: true,
  amount: 0.15,
};

export default function ContactPage() {
  // Current local date - avoids Next.js prerender error
  const [today, setToday] = useState("");

  useEffect(() => {
    const currentDate = new Date();

    const localDate = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, "0"),
      String(currentDate.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(localDate);
  }, []);

  // WhatsApp form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const treatment = formData.get("treatment")?.toString();
    const date = formData.get("date")?.toString();
    const time = formData.get("time")?.toString();
    const message = formData.get("message")?.toString().trim();

    const whatsappMessage = `
*NEW APPOINTMENT REQUEST*
*SG Dental Care*

━━━━━━━━━━━━━━━━━━

*Patient Name:* ${name}
*Phone Number:* ${phone}
*Treatment:* ${treatment}
*Preferred Date:* ${date}
*Preferred Time:* ${time}

*Additional Message:*
${message || "Not provided"}

━━━━━━━━━━━━━━━━━━
Please contact the patient to confirm the appointment.
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    form.reset();
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFEFC]">

      {/* =========================================
          HERO / GET IN TOUCH
      ========================================= */}

      <section className="px-4 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex rounded-full bg-[#F3EEFA] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#7C4DCC]"
          >
            Get in Touch
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-5 font-heading text-3xl font-semibold tracking-tight text-[#30243F] sm:text-4xl md:text-5xl"
          >
            Let's Make Your Smile a {" "}
            <span className="text-[#7C4DCC]">Priority.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#756A80] sm:text-base"
          >
            Have a dental concern or planning your next visit? Get in touch with SG Dental Care.
            We're happy to answer your questions and help you take the next step towards better dental care.
          </motion.p>
        </motion.div>
      </section>

      {/* =========================================
          LOCATION SECTION
      ========================================= */}

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="mb-10 text-center"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex rounded-full bg-[#F3EEFA] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#7C4DCC]"
            >
              Visit Us
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 font-heading text-2xl font-semibold tracking-tight text-[#30243F] sm:text-3xl md:text-4xl"
            >
              Find us in Aruppukottai.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#756A80]"
            >
              Visit SG Dental Care for your dental consultation
              and treatment needs. We look forward to welcoming you.
            </motion.p>
          </motion.div>

          {/* Map + Contact Details */}

          <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">

            {/* Google Map */}

            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              className="relative min-h-80 overflow-hidden rounded-2xl border border-[#E8DFF0] bg-[#F3EEFA] shadow-[0_12px_40px_rgba(48,36,63,0.06)] sm:min-h-100"
            >
              <iframe
                title="SG Dental Care location in Aruppukottai"
                src="https://www.google.com/maps?q=SG%20Dental%20Care%20Aruppukottai%20Tamil%20Nadu&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  position: "absolute",
                  inset: 0,
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <a
                href="https://www.google.com/maps/search/?api=1&query=SG+Dental+Care+Aruppukottai+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#30243F] shadow-lg transition hover:bg-[#F3EEFA]"
              >
                <Navigation className="size-4 text-[#7C4DCC]" />
                Open in Google Maps
                <ArrowUpRight className="size-3.5" />
              </a>
            </motion.div>

            {/* Contact Information */}

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              className="flex flex-col gap-4"
            >
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={item.title}
                    className="flex flex-1 items-start gap-4 rounded-2xl border border-[#E8DFF0] bg-white p-5 shadow-[0_8px_30px_rgba(48,36,63,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(109,63,169,0.09)]"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EEFA] text-[#7C4DCC]">
                      <Icon className="size-5" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#30243F]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#756A80]">
                        {item.description}
                      </p>

                      {item.subDescription && (
                        <p className="mt-1 text-xs leading-5 text-[#9A8FA3]">
                          {item.subDescription}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Action Buttons */}

              <motion.div
                variants={fadeUp}
                className="grid grid-cols-2 gap-3 pt-1"
              >
                <a
                  href="https://wa.me/919114269114"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A879] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1 hover:bg-[#128D66]"
                >
                  <MessageCircle className="size-4" />
                  WhatsApp
                </a>

                <a
                  href="tel:+919114269114"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#30243F] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/10 transition hover:-translate-y-1 hover:bg-[#49365D]"
                >
                  <Phone className="size-4" />
                  Call Now
                </a>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          APPOINTMENT FORM
      ========================================= */}

      <section className="px-4 py-16 sm:px-6 sm:py-20">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto max-w-xl"
        >
          <div className="rounded-2xl border border-[#E8DFF0] bg-white p-5 shadow-[0_15px_55px_rgba(48,36,63,0.09)] sm:p-8">

            {/* Form Heading */}

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              className="mb-7"
            >
              <motion.div
                variants={fadeUp}
                className="mb-4 flex items-center gap-2"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#F3EEFA] text-[#7C4DCC]">
                  <CalendarDays className="size-4" />
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7C4DCC]">
                  Appointment Request
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="font-heading text-2xl font-semibold tracking-tight text-[#30243F]"
              >
                Book your appointment
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-2 text-sm leading-6 text-[#756A80]"
              >
                No long forms. Share your details and we'll
                connect with you on WhatsApp.
              </motion.p>
            </motion.div>

            {/* Appointment Form */}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name + Phone */}

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
                className="grid gap-4 sm:grid-cols-2"
              >
                <motion.div variants={fadeUp}>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold text-[#30243F]"
                  >
                    Full Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-[#E8DFF0] bg-[#FFFEFC] px-4 py-3 text-sm text-[#30243F] outline-none transition placeholder:text-[#B2A8BA] focus:border-[#7C4DCC] focus:ring-2 focus:ring-[#7C4DCC]/10"
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold text-[#30243F]"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    required
                    autoComplete="tel"
                    pattern="[+]?[0-9\s-]{10,15}"
                    title="Enter a valid phone number"
                    className="w-full rounded-xl border border-[#E8DFF0] bg-[#FFFEFC] px-4 py-3 text-sm text-[#30243F] outline-none transition placeholder:text-[#B2A8BA] focus:border-[#7C4DCC] focus:ring-2 focus:ring-[#7C4DCC]/10"
                  />
                </motion.div>
              </motion.div>

              {/* Treatment */}

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
              >
                <label
                  htmlFor="treatment"
                  className="mb-2 block text-xs font-semibold text-[#30243F]"
                >
                  Treatment *
                </label>

                <select
                  id="treatment"
                  name="treatment"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-[#E8DFF0] bg-[#FFFEFC] px-4 py-3 text-sm text-[#30243F] outline-none transition focus:border-[#7C4DCC] focus:ring-2 focus:ring-[#7C4DCC]/10"
                >
                  <option value="" disabled>
                    Select a treatment
                  </option>

                  {treatments.map((treatment) => (
                    <option key={treatment} value={treatment}>
                      {treatment}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Preferred Date + Time */}

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
                className="grid gap-4 sm:grid-cols-2"
              >
                <motion.div variants={fadeUp}>
                  <label
                    htmlFor="date"
                    className="mb-2 block text-xs font-semibold text-[#30243F]"
                  >
                    Preferred Date *
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    min={today || undefined}
                    className="w-full rounded-xl border border-[#E8DFF0] bg-[#FFFEFC] px-4 py-3 text-sm text-[#30243F] outline-none transition focus:border-[#7C4DCC] focus:ring-2 focus:ring-[#7C4DCC]/10"
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label
                    htmlFor="time"
                    className="mb-2 block text-xs font-semibold text-[#30243F]"
                  >
                    Preferred Time *
                  </label>

                  <select
                    id="time"
                    name="time"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-[#E8DFF0] bg-[#FFFEFC] px-4 py-3 text-sm text-[#30243F] outline-none transition focus:border-[#7C4DCC] focus:ring-2 focus:ring-[#7C4DCC]/10"
                  >
                    <option value="" disabled>
                      Select time
                    </option>

                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </motion.div>
              </motion.div>

              {/* Additional Message */}

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
              >
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold text-[#30243F]"
                >
                  Additional Message
                  <span className="ml-1 font-normal text-[#9A8FA3]">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your dental concern..."
                  className="w-full resize-none rounded-xl border border-[#E8DFF0] bg-[#FFFEFC] px-4 py-3 text-sm text-[#30243F] outline-none transition placeholder:text-[#B2A8BA] focus:border-[#7C4DCC] focus:ring-2 focus:ring-[#7C4DCC]/10"
                />
              </motion.div>

              {/* Submit Button */}

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
              >
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#30243F] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-950/10 transition duration-300 hover:-translate-y-1 hover:bg-[#49365D]"
                >
                  <MessageCircle className="size-4" />
                  Send Appointment Request

                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </motion.div>

              {/* Privacy Note */}

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
                className="flex items-start justify-center gap-2 text-center"
              >
                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#16A879]" />

                <p className="text-[10px] leading-5 text-[#9A8FA3]">
                  Your details will be shared with SG Dental Care
                  through WhatsApp to help arrange your appointment.
                </p>
              </motion.div>

            </form>
          </div>

          {/* Bottom Note */}

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="mt-6 text-center text-xs leading-6 text-[#9A8FA3]"
          >
            Submitting a request does not confirm your appointment.
            Our team will contact you to confirm availability.
          </motion.p>

        </motion.div>
      </section>

    </main>
  );
}
