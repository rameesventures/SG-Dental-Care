
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  HeartPulse,
  Users,
  ShieldCheck,
  Star,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    value: 4.0,
    suffix: "K+",
    label: "HAPPY PATIENTS",
    description: "Trusted dental care for growing smiles.",
    icon: Users,
    featured: true,
    decimals: 1,
  },
  {
    value: 10,
    suffix: "+",
    label: "YEARS OF EXPERIENCE",
    description: "Experience you can feel confident about.",
    icon: HeartPulse,
    featured: false,
    decimals: 0,
  },
  {
    value: 100,
    suffix: "%",
    label: "PATIENT FOCUSED",
    description: "Comfort and care at every visit.",
    icon: ShieldCheck,
    featured: false,
    decimals: 0,
  },
  {
    value: 5.0,
    suffix: "★",
    label: "PATIENT RATING",
    description: "Loved and trusted by our patients.",
    icon: Star,
    featured: false,
    decimals: 1,
  },
];

/* =========================
   COUNT UP
========================= */

function CountUp({
  value,
  suffix = "",
  decimals = 0,
  active,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {

    let frameId;
    let startTime;


    if (!active) {
      setCount(0);
      return;
    }

    const duration = 1800;

    const animate = (timestamp) => {
      if (!startTime) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      /*
        Smooth ease-out
      */
      const eased =
        1 - Math.pow(1 - progress, 4);

      setCount(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [active, value]);

  return (
    <>
      {count.toFixed(decimals)}
      {suffix}
    </>
  );
}

/* =========================
   STATS
========================= */

export default function Stats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        /*
          Visible:
          counter starts

          Not visible:
          counter resets
        */
        setStarted(entry.isIntersecting);
      },
      {
        /*
          20% section visible aana
          animation start aagum
        */
        threshold: 0.2,

        /*
          Small margin gives a smoother trigger
        */
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative isolate
        overflow-hidden
        bg-white
        px-4 py-16
        text-[#30243F]
        sm:px-6 sm:py-20
        lg:px-8 lg:py-24
      "
    >

      {/* =========================
          BACKGROUND DECORATION
      ========================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-32 top-0
          -z-10
          h-80 w-80
          rounded-full
          bg-[#CDB8E8]/30
          blur-[120px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-32 -left-20
          -z-10
          h-80 w-80
          rounded-full
          bg-[#E7DDF3]/50
          blur-[120px]
        "
      />

      <div className="mx-auto max-w-7xl">

        {/* =========================
            SECTION HEADING
        ========================= */}

        <div
          className="
            mb-10
            flex flex-col gap-5
            md:mb-14
            md:flex-row
            md:items-end
            md:justify-between
          "
        >

          <div>

            <div
              className="
                mb-4
                flex items-center gap-3
              "
            >
              <span
                className="
                  h-px w-8
                  bg-[#7C4DCC]
                "
              />

              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.3em]
                  text-[#7C4DCC]
                  sm:text-xs
                "
              >
                Why Patients Trust Us
              </span>
            </div>

            <h2
              className="
                max-w-2xl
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
              Care you can trust,

              <span
                className="
                  block
                  italic
                  text-[#7C4DCC]
                "
              >
                confidence you can feel.
              </span>
            </h2>

          </div>

          <p
            className="
              max-w-sm
              text-sm
              leading-7
              text-[#756A80]
            "
          >
            From routine checkups to advanced
            dental treatments, we focus on
            comfortable care, clear guidance,
            and healthier smiles.
          </p>

        </div>

        {/* =========================
            STATS CARDS
        ========================= */}

        <div
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`
                  group
                  relative
                  min-h-56.25
                  overflow-hidden
                  rounded-2xl
                  border
                  p-6
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  sm:p-7

                  ${stat.featured
                    ? `
                        border-[#CDB8E8]
                        bg-[#F6F1FA]
                        shadow-[0_12px_40px_rgba(124,77,204,0.08)]
                      `
                    : `
                        border-[#E8DFF0]
                        bg-white
                        hover:border-[#CDB8E8]
                        hover:bg-[#FBF9FE]
                        hover:shadow-[0_12px_35px_rgba(124,77,204,0.07)]
                      `
                  }
                `}
              >

                {/* Decorative Number */}
                <span
                  className="
                    pointer-events-none
                    absolute
                    -right-2
                    -top-7
                    font-heading
                    text-[115px]
                    font-semibold
                    leading-none
                    text-[#7C4DCC]/4.5
                    transition-colors
                    duration-500
                    group-hover:text-[#7C4DCC]/8
                  "
                >
                  0{index + 1}
                </span>

                {/* Icon + Arrow */}
                <div
                  className="
                    relative
                    flex
                    items-start
                    justify-between
                  "
                >

                  <div
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      border
                      transition-colors
                      duration-300

                      ${stat.featured
                        ? `
                            border-[#CDB8E8]
                            bg-[#E9DDF5]
                            text-[#7C4DCC]
                          `
                        : `
                            border-[#E8DFF0]
                            bg-[#F8F4FB]
                            text-[#756A80]
                            group-hover:border-[#CDB8E8]
                            group-hover:text-[#7C4DCC]
                          `
                      }
                    `}
                  >
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.5}
                    />
                  </div>



                </div>

                {/* =========================
                    STAT CONTENT
                ========================= */}

                <div
                  className="
                    relative
                    mt-8
                  "
                >

                  <p
                    className="
                      font-heading
                      text-5xl
                      font-semibold
                      tracking-tight
                      text-[#30243F]
                      sm:text-6xl
                    "
                  >
                    <CountUp
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      active={started}
                    />
                  </p>

                  <p
                    className="
                      mt-4
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.2em]
                      text-[#7C4DCC]
                      sm:text-[11px]
                    "
                  >
                    {stat.label}
                  </p>

                  <p
                    className="
                      mt-2
                      text-xs
                      leading-5
                      text-[#756A80]
                      sm:text-sm
                    "
                  >
                    {stat.description}
                  </p>

                </div>

                {/* Bottom Accent */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-0.5
                    w-0
                    bg-[#7C4DCC]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />

              </div>
            );
          })}

        </div>

        {/* Bottom Note */}

        <div
          className="
            mt-8
            flex
            flex-col
            gap-3
            border-t
            border-[#E8DFF0]
            pt-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <p
            className="
              text-xs
              text-[#756A80]
            "
          >
            Comfortable care. Clear guidance.
            Healthier smiles.
          </p>

          <div
            className="
              flex
              items-center
              gap-2
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.2em]
              text-[#756A80]
            "
          >
            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-[#7C4DCC]
              "
            />

            SG DENTAL CARE
          </div>

        </div>

      </div>
    </section>
  );
}
