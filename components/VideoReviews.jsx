
"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
  Heart,
} from "lucide-react";

import { Card } from "@/components/ui/card";

// ======================================================
// PATIENT VIDEO TESTIMONIALS
// Replace placeholder URLs with actual YouTube links.
// ======================================================

const testimonials = [
  {
    number: "01",
    name: "Patient Testimonial",
    treatment: "Teeth Cleaning",
    review:
      "A patient's experience and feedback about their dental care journey at SG Dental Care.",
    video: "https://www.youtube.com/watch?v=e5LAtsd7Lfs",
  },
  {
    number: "02",
    name: "Patient Testimonial",
    treatment: "Wisdom Tooth Treatment",
    review:
      "Listen to a patient's experience with their wisdom tooth care and treatment.",
    video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2",
  },
  {
    number: "03",
    name: "Patient Testimonial",
    treatment: "Orthodontic Care",
    review:
      "Hear about a patient's experience during their smile alignment journey.",
    video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_3",
  },
  {
    number: "04",
    name: "Patient Testimonial",
    treatment: "Dental Consultation",
    review:
      "Discover what patients share about their experience at SG Dental Care.",
    video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_4",
  },
];

// ======================================================
// YOUTUBE VIDEO ID
// Supports YouTube, Shorts and youtu.be links.
// ======================================================

const getYoutubeVideoId = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);
    let videoId = "";

    if (parsedUrl.hostname.includes("youtu.be")) {
      videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
    } else if (parsedUrl.hostname.includes("youtube.com")) {
      videoId = parsedUrl.searchParams.get("v");

      if (!videoId && parsedUrl.pathname.includes("/embed/")) {
        videoId = parsedUrl.pathname
          .split("/embed/")[1]
          ?.split("/")[0];
      }

      if (!videoId && parsedUrl.pathname.includes("/shorts/")) {
        videoId = parsedUrl.pathname
          .split("/shorts/")[1]
          ?.split("/")[0];
      }
    }

    if (!videoId || videoId.startsWith("YOUR_VIDEO_ID")) {
      return "";
    }

    return videoId;
  } catch {
    return "";
  }
};

// ======================================================
// YOUTUBE THUMBNAIL
// ======================================================

const getYoutubeThumbnail = (url) => {
  const videoId = getYoutubeVideoId(url);

  if (!videoId) return "";

  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
};

// ======================================================
// YOUTUBE EMBED URL
// ======================================================

const getYoutubeEmbedUrl = (url) => {
  const videoId = getYoutubeVideoId(url);

  if (!videoId) return "";

  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
};

// ======================================================
// SMOOTH SCROLL ANIMATIONS
// ======================================================

const smoothFadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const smoothFadeIn = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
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
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

// ======================================================
// COMPONENT
// ======================================================

const CaseStudies = () => {
  const sliderRef = useRef(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  // ==================================================
  // SLIDER NAVIGATION
  // ==================================================

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const firstCard = slider.querySelector(
      "[data-testimonial-card]"
    );

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 20;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const scrollLeft = () => scrollSlider(-1);
  const scrollRight = () => scrollSlider(1);

  // ==================================================
  // CLOSE MODAL WITH ESCAPE KEY
  // ==================================================

  useEffect(() => {
    if (!selectedVideo) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedVideo]);

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <section
      id="patient-testimonials"
      className="relative isolate overflow-hidden bg-[#2A2033] py-20 sm:py-24"
    >

      {/* ==================================================
          GRID BACKGROUND
      ================================================== */}

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(205,184,232,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(205,184,232,0.045) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      {/* ==================================================
          BACKGROUND GLOW
      ================================================== */}

      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-105 w-105 rounded-full bg-[#7C4DCC]/20 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-105 w-105 rounded-full bg-[#A77BE0]/15 blur-[140px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-75 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C4DCC]/6 blur-[120px]" />

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ==================================================
            HEADER
        ================================================== */}

        <motion.div
          variants={smoothFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
        >

          <div className="max-w-2xl">

            {/* EYEBROW */}

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#CDB8E8]/15 bg-white/4 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#CDB8E8] md:text-xs">

              <span className="h-1.5 w-1.5 rounded-full bg-[#CDB8E8] shadow-[0_0_8px_#CDB8E8]" />

              Patient Stories

            </div>

            {/* TITLE */}

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">

              Happy Patients.

              <br />

              <span className="bg-linear-to-r from-white via-[#CDB8E8] to-[#A77BE0] bg-clip-text text-transparent">
                Beautiful Smiles.
              </span>

            </h2>

            {/* DESCRIPTION */}

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">

              Don't just take our word for it. Hear directly from our
              patients as they share their experiences and dental care
              journeys with SG Dental Care.

            </p>

          </div>

          {/* SLIDER CONTROLS */}

          <div className="flex gap-2">

            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/4 text-white/70 transition-all duration-300 hover:border-[#CDB8E8]/50 hover:bg-[#7C4DCC]/30 hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              onClick={scrollRight}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/4 text-white/70 transition-all duration-300 hover:border-[#CDB8E8]/50 hover:bg-[#7C4DCC]/30 hover:text-white"
            >
              <ArrowRight size={18} />
            </button>

          </div>

        </motion.div>

        {/* ==================================================
            TESTIMONIAL SLIDER
            Desktop: 3 cards
            Tablet: 2 cards
            Mobile: 1 card
        ================================================== */}

        <motion.div
          ref={sliderRef}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: "none",
          }}
        >

          {testimonials.map((item) => {
            const thumbnail = getYoutubeThumbnail(item.video);
            const hasVideo = Boolean(getYoutubeVideoId(item.video));

            return (
              <motion.div
                key={item.number}
                variants={smoothFadeIn}
                data-testimonial-card
                className="min-w-[85%] snap-start sm:min-w-[calc((100%-20px)/2)] lg:min-w-[calc((100%-40px)/3)]"
              >

                <Card className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#35283F]/90 p-0 shadow-lg shadow-black/10 transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8]/40 hover:bg-[#3A2C46] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]">

                  {/* ==================================================
                      VIDEO THUMBNAIL
                  ================================================== */}

                  <button
                    type="button"
                    onClick={() => {
                      if (hasVideo) {
                        setSelectedVideo(item);
                      }
                    }}
                    disabled={!hasVideo}
                    aria-label={`Watch testimonial: ${item.treatment}`}
                    className="relative block aspect-video w-full overflow-hidden bg-[#1C1424] text-left disabled:cursor-default"
                  >

                    {/* YOUTUBE IMAGE */}

                    {hasVideo && (
                      <img
                        src={thumbnail}
                        alt={`${item.name} - ${item.treatment}`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(event) => {
                          if (
                            event.currentTarget.dataset.fallback !== "used"
                          ) {
                            event.currentTarget.dataset.fallback = "used";
                            event.currentTarget.src =
                              `https://img.youtube.com/vi/${getYoutubeVideoId(item.video)}/mqdefault.jpg`;
                          }
                        }}
                      />
                    )}

                    {/* DARK OVERLAY */}

                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-black/10" />

                    {/* NUMBER */}

                    <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-[#1C1424]/75 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-[#CDB8E8] backdrop-blur-md">
                      {item.number}
                    </span>

                    {/* PLAY BUTTON */}

                    <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white text-[#30243F] shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#CDB8E8] group-hover:bg-[#CDB8E8]">

                      <Play
                        size={19}
                        fill="currentColor"
                        className="ml-1"
                      />

                    </div>

                    {/* WATCH LABEL */}

                    <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      Watch Video
                    </span>

                    {/* VIDEO DETAILS */}

                    <div className="absolute bottom-0 left-0 right-0 p-4">

                      <p className="text-[10px] font-semibold text-[#CDB8E8]">
                        {item.treatment}
                      </p>

                      <h3 className="mt-1 text-sm font-semibold text-white transition-colors group-hover:text-[#CDB8E8]">
                        {item.name}
                      </h3>

                    </div>

                  </button>

                  {/* ==================================================
                      CARD CONTENT
                  ================================================== */}

                  <div className="p-5">

                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#CDB8E8]">
                      {item.treatment}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {item.review}
                    </p>

                    <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-semibold text-[#CDB8E8]">

                      <Play size={13} fill="currentColor" />

                      {hasVideo
                        ? "Watch Patient Story"
                        : "Video Coming Soon"}

                    </div>

                  </div>

                </Card>

              </motion.div>
            );
          })}

        </motion.div>

        {/* ==================================================
            BOTTOM CTA
        ================================================== */}

        <motion.div
          variants={smoothFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:flex-row sm:p-8"
        >

          <div>

            <h3 className="text-lg font-bold text-white sm:text-xl">
              Your smile deserves the best care.
            </h3>

            <p className="mt-2 text-sm text-white/60">
              Start your dental care journey with SG Dental Care.
            </p>

          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#CDB8E8] px-6 py-3 text-sm font-semibold text-[#30243F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
          >

            Book an Appointment

            <ArrowUpRight size={17} />

          </a>

        </motion.div>

      </div>

      {/* ==================================================
          VIDEO PLAYER MODAL
      ================================================== */}

      <AnimatePresence>

        {selectedVideo && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setSelectedVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.name}
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.94,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: 20,
              }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#2A2033] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >

              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-[#7C4DCC]"
              >
                <X size={20} />
              </button>

              {/* YOUTUBE VIDEO */}

              <iframe
                key={selectedVideo.video}
                src={getYoutubeEmbedUrl(selectedVideo.video)}
                title={selectedVideo.name}
                className="block aspect-video w-full border-0 bg-black"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />

              {/* VIDEO DETAILS */}

              <div className="px-5 py-5 sm:px-7">

                <p className="text-xs font-semibold uppercase tracking-wider text-[#CDB8E8]">
                  {selectedVideo.treatment}
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                  {selectedVideo.name}
                </h3>

                <p className="mt-2 text-sm text-white/60">
                  SG Dental Care, Aruppukottai
                </p>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
};

export default CaseStudies;
