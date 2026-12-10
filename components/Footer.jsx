"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
  Heart,
  Stethoscope,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const services = [
    { label: "Root Canal Treatment", href: "/services" },
    { label: "Braces & Teeth Alignment", href: "/services" },
    { label: "Dental Cleaning", href: "/services" },
    { label: "Tooth Filling", href: "/services" },
    { label: "Wisdom Tooth Care", href: "/services" },
    { label: "Gum Care", href: "/services" },
  ];

  const exploreLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="w-full bg-[#30243F] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div
          className="
            grid grid-cols-1
            gap-10
            sm:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr_1.25fr]
            lg:gap-12
          "
        >
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              {/* Dental Icon */}
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-xl
                  border border-[#CDB8E8]/50
                  bg-[#CDB8E8]/10
                  text-[#CDB8E8]
                "
              >
                <Stethoscope className="h-6 w-6" />
              </div>

              <div>
                <span
                  className="
                    block
                    font-heading
                    text-xl font-semibold
                    text-white
                  "
                >
                  SG Dental Care
                </span>

                <span
                  className="
                    mt-0.5 block
                    text-[9px]
                    uppercase tracking-[0.24em]
                    text-[#CDB8E8]/80
                  "
                >
                  Care · Comfort · Confidence
                </span>
              </div>
            </Link>

            <p
              className="
                mt-5 max-w-sm
                text-sm leading-7
                text-white/60
              "
            >
              Personalised dental care with clear treatment planning,
              comfortable care and complete dental solutions — helping
              you make confident decisions about your smile and oral health.
            </p>

            {/* Highlights */}
            <div className="mt-6 flex gap-8">
              <div>
                <h3 className="font-heading text-2xl text-[#CDB8E8]">
                  Personalised
                </h3>

                <p
                  className="
                    mt-1
                    text-[10px]
                    uppercase tracking-[0.12em]
                    text-white/45
                  "
                >
                  Treatment Plans
                </p>
              </div>

              <div>
                <h3 className="font-heading text-2xl text-[#CDB8E8]">
                  Complete
                </h3>

                <p
                  className="
                    mt-1
                    text-[10px]
                    uppercase tracking-[0.12em]
                    text-white/45
                  "
                >
                  Dental Care
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="
                relative inline-block
                pb-3
                text-sm font-semibold
              "
            >
              Our Services

              <span
                className="
                  absolute bottom-0 left-0
                  h-px w-14
                  bg-[#CDB8E8]
                "
              />
            </h3>

            <ul
              className="
                mt-5 space-y-4
                text-sm text-white/60
              "
            >
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="
                      transition-colors
                      hover:text-[#CDB8E8]
                    "
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3
              className="
                relative inline-block
                pb-3
                text-sm font-semibold
              "
            >
              Explore

              <span
                className="
                  absolute bottom-0 left-0
                  h-px w-14
                  bg-[#CDB8E8]
                "
              />
            </h3>

            <ul
              className="
                mt-5 space-y-4
                text-sm text-white/60
              "
            >
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="
                      transition-colors
                      hover:text-[#CDB8E8]
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="
                relative inline-block
                pb-3
                text-sm font-semibold
              "
            >
              Get in Touch

              <span
                className="
                  absolute bottom-0 left-0
                  h-px w-20
                  bg-[#CDB8E8]
                "
              />
            </h3>

            <div
              className="
                mt-5 space-y-4
                text-sm text-white/60
              "
            >
              {/* Location */}
              <div className="flex items-start gap-3">
                <MapPin
                  className="
                    mt-0.5 size-4
                    shrink-0
                    text-[#CDB8E8]
                  "
                />

                <span>
                  Aruppukottai, Tamil Nadu
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone
                  className="
                    size-4
                    shrink-0
                    text-[#CDB8E8]
                  "
                />

                <a
                  href="tel:+919114269114"
                  className="
                    transition-colors
                    hover:text-white
                  "
                >
                  +91 9114 26 9114
                </a>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail
                  className="
                    mt-0.5 size-4
                    shrink-0
                    text-[#CDB8E8]
                  "
                />

                <a
                  href="mailto:doctor.gayathri@sgdentalcares.com"
                  className="
                    break-all
                    transition-colors
                    hover:text-white
                    text-[13.5px]
                  "
                >
                 doctor.gayathri@sgdentalcares.com
                </a>
              </div>

              {/* Timing */}
              <div className="flex items-center gap-3">
                <Clock3
                  className="
                    size-4
                    shrink-0
                    text-[#CDB8E8]
                  "
                />

                <span>
                  Monday to Sunday
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-6 flex gap-2">

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                  hover:border-pink-600
                  hover:bg-pink-600
                  hover:text-white
                "
              >
                <FaInstagram className="size-4" />
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                 hover:border-blue-600
                  hover:bg-blue-600
                  hover:text-white
                "
              >
                <FaFacebookF className="size-4" />
              </a>

              <a
                href="https://wa.me/919114269114"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                  hover:border-[#25D366]
                  hover:bg-[#25D366]
                  hover:text-white
                "
              >
                <FaWhatsapp className="size-4" />
              </a>
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="
                mt-6
                inline-flex items-center gap-2
                text-xs font-medium
                uppercase tracking-[0.15em]
                text-[#CDB8E8]
                transition-colors
                hover:text-white
              "
            >
              Book Your Appointment
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Divider */}
      <Separator className="bg-white/10" />

      {/* Bottom Footer */}
      <div
        className="
          mx-auto
          flex max-w-7xl
          flex-col gap-4
          px-5 py-5
          text-xs text-white/45
          sm:px-8
          md:flex-row
          md:items-center
          md:justify-between
          lg:px-10
        "
      >
        <p className="flex flex-wrap items-center gap-1.5">
          © {year ?? "2026"} SG Dental Care. Made with

          <Heart
            className="
              size-3
              fill-[#CDB8E8]
              text-[#CDB8E8]
            "
          />

          for healthier smiles.
        </p>

        <div className="flex flex-wrap gap-5">
          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="transition-colors hover:text-white"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;