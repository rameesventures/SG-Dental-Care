
"use client";

import React from "react";
import {
  Star,
  Quote,
  HeartHandshake,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Priya S",
    place: "Aruppukottai, Tamil Nadu",
    review:
      "I was quite nervous about getting dental treatment, but the way everything was explained clearly made me feel much more comfortable. I knew what the problem was and what my treatment options were.",
  },
  {
    name: "Karthik R",
    place: "Aruppukottai, Tamil Nadu",
    review:
      "I was looking for braces and wanted to understand the treatment properly before starting. The consultation helped me understand my alignment, treatment plan and what to expect throughout the process.",
  },
  {
    name: "Nithya M",
    place: "Aruppukottai, Tamil Nadu",
    review:
      "I really liked that the treatment was explained in a simple way. The doctor discussed the options and cost clearly, so I could make a decision without feeling confused or pressured.",
  },
  {
    name: "Harini P",
    place: "Aruppukottai, Tamil Nadu",
    review:
      "I had been postponing my dental treatment because I was worried about the cost. The flexible payment options made it easier for me to plan the treatment without taking the entire financial burden at once.",
  },
  {
    name: "Arun K",
    place: "Aruppukottai, Tamil Nadu",
    review:
      "I had multiple dental concerns and wanted a place where I could get proper guidance instead of visiting different clinics. Having different dental treatments under one roof was very convenient.",
  },
  {
    name: "Divya R",
    place: "Aruppukottai, Tamil Nadu",
    review:
      "The overall experience felt comfortable and patient-friendly. I especially appreciated the time taken to explain my treatment instead of rushing through the consultation.",
  },
];

const ReviewCard = ({ review, index }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <Card
        className="
          group h-full
          rounded-2xl
          border-[#E8DFF0]
          bg-white
          py-0
          shadow-[0_8px_30px_rgba(109,63,169,0.04)]
          transition-all duration-300
          hover:-translate-y-1
          hover:border-[#D8C6EA]
          hover:shadow-[0_16px_40px_rgba(109,63,169,0.10)]
        "
      >
        <CardContent className="flex h-full flex-col p-5 sm:p-6">

          {/* Top */}
          <div className="flex items-center justify-between">

            {/* Stars */}
            <div
              className="flex gap-1 text-[#7C4DCC]"
              aria-label="5 star rating"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="size-3.5 fill-current"
                  strokeWidth={1.5}
                />
              ))}
            </div>

            {/* Quote */}
            <Quote
              className="
                size-6
                text-[#DCCCEB]
                transition-transform duration-300
                group-hover:scale-110
              "
            />
          </div>

          {/* Review */}
          <p
            className="
              mt-4 flex-1
              text-sm leading-7
              text-[#756A80]
            "
          >
            “{review.review}”
          </p>

          {/* Patient */}
          <div
            className="
              mt-5
              flex items-center gap-3
              border-t border-[#F0EAF3]
              pt-4
            "
          >
            {/* Avatar */}
            <div
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-full
                bg-[#F3EEFA]
                text-[#7C4DCC]
                transition-all duration-300
                group-hover:bg-[#EDE4F7]
              "
            >
              <HeartHandshake
                className="size-4"
                strokeWidth={1.7}
              />
            </div>

            <div className="min-w-0">
              <p
                className="
                  truncate
                  text-sm font-semibold
                  text-[#30243F]
                "
              >
                {review.name}
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  text-[#8B8190]
                "
              >
                {review.place}
              </p>
            </div>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
};

const Reviews = () => {
  return (
    <section
      className="
        w-full
        bg-[#FBF9FE]
        py-16
        sm:py-20
        lg:py-24
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center"
        >

          <p
            className="
              inline-flex items-center gap-2
              text-[10px] font-semibold
              uppercase tracking-[0.3em]
              text-[#7C4DCC]
              sm:text-xs
            "
          >
            <HeartHandshake className="size-4" />
            Patient Experiences
          </p>

          <h2
            className="
              mt-4
              font-heading
              text-3xl font-medium
              leading-tight
              text-[#30243F]
              sm:text-4xl lg:text-5xl
            "
          >
            Care That Patients
            <span className="block italic text-[#7C4DCC]">
              Feel Good About.
            </span>
          </h2>

          <p
            className="
              mx-auto mt-4
              max-w-2xl
              text-sm leading-7
              text-[#756A80]
              sm:text-base
            "
          >
            From clear treatment planning to a comfortable dental
            experience, we focus on making every visit simple,
            transparent and patient-friendly.
          </p>

        </motion.div>

        {/* Review Grid */}
        <div
          className="
            mt-10
            grid grid-cols-1
            items-stretch
            gap-5
            sm:mt-14
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {reviews.map((review, index) => (
            <ReviewCard
              key={`${review.name}-${review.place}`}
              review={review}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.65,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 text-center sm:mt-12"
        >

          <p className="text-sm text-[#756A80]">
            Have a dental concern you&apos;d like to discuss?
          </p>

          <Link
            href="https://wa.me/919114269114"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-4
              inline-flex min-h-12
              w-full sm:w-auto
              items-center justify-center
              gap-3
              rounded-xl
              bg-[#25D366]
              px-7 py-3
              text-sm font-semibold
              text-white
              shadow-[0_8px_25px_rgba(37,211,102,0.18)]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#128C7E]
              hover:shadow-[0_12px_30px_rgba(37,211,102,0.25)]
            "
          >
            <FaWhatsapp className="size-5" />
            Chat With Us on WhatsApp
          </Link>

        </motion.div>

      </div>
    </section>
  );
};

export default Reviews;
