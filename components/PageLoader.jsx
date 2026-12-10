
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const PageLoader = () => {
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const loaderKey = "sg-dental-loader-shown";

    const hasVisited = sessionStorage.getItem(loaderKey);

    if (!hasVisited) {
      // Mark loader as shown for this browser tab
      sessionStorage.setItem(loaderKey, "true");
      setLoading(true);
    }

    setChecked(true);
  }, []);

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [loading]);

  if (!checked) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="
            fixed inset-0 z-9999
            flex items-center justify-center
            overflow-hidden
            bg-[#FBF9FE]
          "
        >
          {/* Background ambient glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: [0.25, 0.5, 0.25],
              scale: [0.8, 1.15, 0.8],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              h-105 w-105
              rounded-full
              bg-[#7C4DCC]/15
              blur-[110px]
            "
          />

          {/* Main loader */}
          <div className="relative flex flex-col items-center">

            {/* Rotating ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 360,
              }}
              transition={{
                opacity: {
                  duration: 0.5,
                },
                scale: {
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                },
                rotate: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
              className="
                absolute
                -inset-8
                rounded-full
                border
                border-transparent
                border-t-[#7C4DCC]
                border-r-[#CDB8E8]
                border-b-transparent
                border-l-transparent
              "
            />

            {/* Inner soft ring */}
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                -inset-4
                rounded-full
                border
                border-[#E8DFF0]
                border-t-[#B997D8]
              "
            />

            {/* Logo container */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.75,
                y: 15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                relative
                flex
                h-32
                w-32
                items-center
                justify-center
                rounded-full
                bg-white
                shadow-[0_15px_60px_rgba(124,77,204,0.16)]
                sm:h-36
                sm:w-36
              "
            >
              <motion.div
                animate={{
                  scale: [1, 1.04, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-26.25 sm:w-30"
              >
                <Image
                  src="/logo/SG Dental Care Logo.png"
                  alt="SG Dental Care"
                  width={500}
                  height={200}
                  priority
                  className="h-auto w-full object-contain"
                />
              </motion.div>
            </motion.div>

            {/* Brand name */}
            <div className="mt-12 overflow-hidden text-center">
              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                  letterSpacing: "0.7em",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing: "0.32em",
                }}
                transition={{
                  duration: 1,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  text-[11px]
                  font-semibold
                  text-[#30243F]
                  sm:text-xs
                "
              >
                SG DENTAL CARE
              </motion.p>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.9,
                }}
                className="
                  mt-2
                  text-[9px]
                  uppercase
                  tracking-[0.28em]
                  text-[#8B7C94]
                "
              >
                Care · Comfort · Confidence
              </motion.p>
            </div>

            {/* Animated dots */}
            <div className="mt-7 flex items-center gap-1.5">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{
                    y: [0, -5, 0],
                    opacity: [0.35, 1, 0.35],
                  }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: dot * 0.15,
                    ease: "easeInOut",
                  }}
                  className="
                    size-1.5
                    rounded-full
                    bg-[#7C4DCC]
                  "
                />
              ))}
            </div>
          </div>

          {/* Bottom micro text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="
              absolute
              bottom-7
              text-[8px]
              font-medium
              uppercase
              tracking-[0.3em]
              text-[#A99CAF]
            "
          >
            Your smile, our care
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
