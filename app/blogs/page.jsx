
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Search,
  X,
  Clock3,
  BookOpen,
  Heart,
  Sparkles,
  Smile,
  Stethoscope,
  ShieldCheck,
  Activity,
  MessageCircle,
  CalendarDays,
} from "lucide-react";

// ======================================================
// ANIMATIONS
// ======================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

// ======================================================
// BLOG DATA
// ======================================================

const blogs = [
  {
    id: 1,
    category: "Dental Tips",
    readTime: "4 min read",
    title: "How to Maintain Healthy Teeth Every Day",
    description:
      "Simple everyday habits that can help you care for your teeth and maintain good oral hygiene.",
    icon: Smile,
    content: [
      {
        heading: "Make brushing a daily habit",
        text:
          "Brush your teeth twice a day using fluoride toothpaste and a soft-bristled toothbrush. Brush gently and pay attention to all tooth surfaces.",
      },
      {
        heading: "Do not forget to clean between teeth",
        text:
          "Food particles and plaque can collect between teeth where a toothbrush may not reach easily. Flossing or using an appropriate interdental cleaning aid can help clean these areas.",
      },
      {
        heading: "Be mindful of your food and drinks",
        text:
          "Frequent sugary snacks and drinks can increase the risk of tooth decay. Choose balanced meals and drink water regularly.",
      },
      {
        heading: "Visit a dentist when needed",
        text:
          "Dental assessments can help identify concerns and provide guidance based on your oral health needs.",
      },
    ],
    takeaway:
      "Consistent oral hygiene habits are an important part of looking after your smile.",
  },
  {
    id: 2,
    category: "Treatments",
    readTime: "5 min read",
    title: "Understanding Root Canal Treatment",
    description:
      "Learn why root canal treatment may be recommended and what happens during the procedure.",
    icon: Stethoscope,
    content: [
      {
        heading: "What is root canal treatment?",
        text:
          "Root canal treatment is a procedure used to treat infection or damage inside a tooth. It involves treating the affected tissue within the tooth to help preserve the natural tooth where possible.",
      },
      {
        heading: "When might it be needed?",
        text:
          "A dentist may consider root canal treatment when the inner part of a tooth becomes infected or damaged. Tooth pain, sensitivity or swelling may need dental assessment.",
      },
      {
        heading: "What happens during treatment?",
        text:
          "The dentist examines the tooth and explains the procedure. The affected tissue is treated, and the tooth is restored as appropriate.",
      },
      {
        heading: "Why seek an assessment?",
        text:
          "An examination helps the dentist understand the condition of the tooth and discuss suitable treatment options.",
      },
    ],
    takeaway:
      "A dental examination is the best way to understand whether root canal treatment is appropriate for your tooth.",
  },
  {
    id: 3,
    category: "Oral Hygiene",
    readTime: "4 min read",
    title: "Why Professional Dental Cleaning Matters",
    description:
      "Understand plaque build-up, professional cleaning and how to care for your gums.",
    icon: Sparkles,
    content: [
      {
        heading: "What is dental plaque?",
        text:
          "Plaque is a soft layer of bacteria that forms on teeth. If it is not removed regularly, it can harden into deposits that are more difficult to clean at home.",
      },
      {
        heading: "What happens during professional cleaning?",
        text:
          "Professional dental cleaning involves removing plaque and hardened deposits from the teeth. The dental professional can also assess your oral hygiene needs.",
      },
      {
        heading: "How often should you get cleaning?",
        text:
          "The appropriate frequency depends on your oral health, gum condition and individual dental needs. Your dental professional can guide you.",
      },
      {
        heading: "Care after cleaning",
        text:
          "Continue brushing twice daily, cleaning between teeth and following the advice given during your dental visit.",
      },
    ],
    takeaway:
      "Professional cleaning and good daily oral hygiene work together to support healthy teeth and gums.",
  },
  {
    id: 4,
    category: "Braces & Alignment",
    readTime: "5 min read",
    title: "Braces and Teeth Alignment: What to Know",
    description:
      "A simple introduction to braces, tooth alignment and orthodontic consultations.",
    icon: Smile,
    content: [
      {
        heading: "What is orthodontic treatment?",
        text:
          "Orthodontic treatment focuses on the alignment of teeth and the way the upper and lower teeth meet.",
      },
      {
        heading: "Why do people consider braces?",
        text:
          "People may seek orthodontic care for crowded teeth, spacing, bite concerns or other alignment-related reasons.",
      },
      {
        heading: "What happens at a consultation?",
        text:
          "The dentist or orthodontic professional assesses the teeth and bite, discusses concerns and explains possible treatment options.",
      },
      {
        heading: "Is treatment the same for everyone?",
        text:
          "No. The type and duration of orthodontic treatment depend on individual dental needs and the treatment plan.",
      },
    ],
    takeaway:
      "An orthodontic assessment can help you understand which alignment options may suit your needs.",
  },
  {
    id: 5,
    category: "Tooth Care",
    readTime: "4 min read",
    title: "Tooth Decay: Causes, Signs and Prevention",
    description:
      "Learn about common causes of tooth decay and everyday steps that support healthy teeth.",
    icon: ShieldCheck,
    content: [
      {
        heading: "What causes tooth decay?",
        text:
          "Tooth decay can develop when bacteria in dental plaque use sugars from food and drinks to produce acids that affect tooth enamel.",
      },
      {
        heading: "What signs should you notice?",
        text:
          "Tooth sensitivity, discomfort, visible changes or pain may be reasons to seek a dental assessment. Some early stages may not cause noticeable symptoms.",
      },
      {
        heading: "How can you reduce the risk?",
        text:
          "Brush twice daily with fluoride toothpaste, clean between teeth, limit frequent sugary snacks and drinks, and seek dental advice.",
      },
      {
        heading: "Why early assessment matters",
        text:
          "A dental examination can help identify decay and discuss suitable care before the problem progresses.",
      },
    ],
    takeaway:
      "Daily oral hygiene and timely dental assessments are important parts of preventing and managing tooth decay.",
  },
  {
    id: 6,
    category: "Wisdom Tooth Care",
    readTime: "5 min read",
    title: "Wisdom Tooth Pain: When Should You Visit a Dentist?",
    description:
      "Understand common wisdom tooth concerns and why dental assessment is important.",
    icon: Activity,
    content: [
      {
        heading: "What are wisdom teeth?",
        text:
          "Wisdom teeth are the last molars to develop, usually towards the back of the mouth. Their position and available space can vary between people.",
      },
      {
        heading: "Why can wisdom teeth cause discomfort?",
        text:
          "A wisdom tooth may become impacted or may not have enough space to emerge properly. This can sometimes cause pain, swelling or difficulty cleaning the area.",
      },
      {
        heading: "When should you seek dental advice?",
        text:
          "Persistent pain, swelling, difficulty opening your mouth or discomfort around the back teeth should be assessed by a dental professional.",
      },
      {
        heading: "Does every wisdom tooth need removal?",
        text:
          "No. The need for removal depends on the tooth's position, symptoms and dental assessment. Your dentist can explain suitable options.",
      },
    ],
    takeaway:
      "Do not ignore persistent wisdom tooth discomfort. Seek an assessment to understand the cause.",
  },
  {
    id: 7,
    category: "Gum Health",
    readTime: "4 min read",
    title: "Bleeding Gums: Common Causes and Care",
    description:
      "Understand why gums may bleed and what steps you can take to care for your oral health.",
    icon: Heart,
    content: [
      {
        heading: "Why might gums bleed?",
        text:
          "Bleeding gums can be associated with plaque build-up and gum inflammation. Other factors may also contribute, so the cause should be assessed.",
      },
      {
        heading: "Common signs to notice",
        text:
          "Redness, swelling, tenderness, bleeding while brushing or persistent bad breath may indicate a gum-related concern.",
      },
      {
        heading: "What can you do at home?",
        text:
          "Brush gently twice a day, clean between teeth and maintain a consistent oral hygiene routine. Avoid brushing aggressively.",
      },
      {
        heading: "When should you visit a dentist?",
        text:
          "If bleeding continues or you notice swelling, pain or other changes, arrange a dental assessment.",
      },
    ],
    takeaway:
      "Healthy gums are an important part of oral health. Persistent bleeding deserves professional attention.",
  },
  {
    id: 8,
    category: "Dental Tips",
    readTime: "3 min read",
    title: "How Often Should You Visit a Dentist?",
    description:
      "Find out why dental check-ups matter and why visit frequency can differ between people.",
    icon: CalendarDays,
    content: [
      {
        heading: "Why are dental check-ups useful?",
        text:
          "Dental check-ups allow a professional to assess your teeth, gums and other oral health concerns.",
      },
      {
        heading: "Does everyone need the same schedule?",
        text:
          "No. The recommended frequency can vary depending on oral health, dental history and individual risk factors.",
      },
      {
        heading: "What happens during a visit?",
        text:
          "A visit may involve discussing concerns, examining your teeth and gums and talking about any recommended care.",
      },
      {
        heading: "Do not wait for pain",
        text:
          "Some dental concerns may not cause obvious symptoms in their early stages. Ask your dentist about a suitable check-up schedule.",
      },
    ],
    takeaway:
      "Your dentist can help decide a check-up schedule that suits your individual oral health needs.",
  },
  {
    id: 9,
    category: "General Dental Care",
    readTime: "4 min read",
    title: "Tooth Sensitivity: What Could Be the Reason?",
    description:
      "Learn about common reasons for tooth sensitivity and when to seek dental guidance.",
    icon: Sparkles,
    content: [
      {
        heading: "What does tooth sensitivity feel like?",
        text:
          "Tooth sensitivity can cause a short, sharp discomfort when teeth come into contact with cold, hot, sweet or acidic foods and drinks.",
      },
      {
        heading: "What might cause it?",
        text:
          "Possible causes include enamel wear, exposed tooth roots, cavities, cracks or other dental concerns.",
      },
      {
        heading: "What should you do?",
        text:
          "Avoid brushing aggressively and discuss persistent sensitivity with a dentist. A dental examination can help identify the cause.",
      },
      {
        heading: "Why should you not ignore it?",
        text:
          "Sensitivity can have different causes, and the right care depends on the underlying issue.",
      },
    ],
    takeaway:
      "Persistent or worsening tooth sensitivity should be assessed by a dental professional.",
  },

];

// ======================================================
// CATEGORIES
// ======================================================

const categories = [
  "All",
  "Dental Tips",
  "Treatments",
  "Oral Hygiene",
  "Braces & Alignment",
  "Tooth Care",
  "Wisdom Tooth Care",
  "Gum Health",
  "General Dental Care",
];

// ======================================================
// PAGE
// ======================================================

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBlog, setSelectedBlog] = useState(null);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" ||
        blog.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        blog.title.toLowerCase().includes(query) ||
        blog.description.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="overflow-hidden bg-[#FBF9FE] text-[#30243F]">

      {/* ==================================================
          HERO SECTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#FBF9FE] py-24 sm:py-28">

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
            <BookOpen size={13} />
            Dental Health Blog
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-tight tracking-tight text-[#30243F] sm:text-5xl lg:text-6xl"
          >
            Dental Tips & Guides
            <span className="block bg-linear-to-r from-[#7C4DCC] to-[#B18AE8] bg-clip-text text-transparent">
              For Healthier Smiles.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#756A80] sm:text-base"
          >
            Simple dental information to help you understand oral
            health, treatments and everyday dental care.
            Read helpful guides from SG Dental Care, Aruppukottai.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#30243F] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#7C4DCC]"
            >
              Book Appointment
              <ArrowUpRight size={16} />
            </Link>

            <a
              href="https://wa.me/919114269114"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8DFF0] bg-white px-6 py-3.5 text-sm font-semibold text-[#7C4DCC] transition-all hover:-translate-y-1 hover:border-[#7C4DCC]"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ==================================================
          BLOG CONTENT
      ================================================== */}

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* SECTION HEADING */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="mb-9"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C4DCC]">
              Explore Our Articles
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#30243F] sm:text-4xl">
              Learn More About Your Smile.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#756A80]">
              Helpful reading for everyday dental care and
              understanding common dental treatments.
            </p>
          </motion.div>

          {/* SEARCH */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="mb-7"
          >
            <div className="relative max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A98AD6]"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search dental articles..."
                className="w-full rounded-full border border-[#E8DFF0] bg-white py-3.5 pl-11 pr-5 text-sm text-[#30243F] outline-none transition-all placeholder:text-[#A69BAC] focus:border-[#7C4DCC] focus:ring-4 focus:ring-[#7C4DCC]/10"
              />
            </div>
          </motion.div>

          {/* CATEGORY FILTER */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="mb-10 flex gap-2 overflow-x-auto pb-3"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${activeCategory === category
                  ? "border-[#7C4DCC] bg-[#7C4DCC] text-white shadow-md shadow-[#7C4DCC]/20"
                  : "border-[#E8DFF0] bg-white text-[#756A80] hover:border-[#7C4DCC] hover:text-[#7C4DCC]"
                  }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* RESULTS COUNT */}

          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs font-medium text-[#756A80]">
              Showing {filteredBlogs.length} articles
            </p>

            <span className="text-xs text-[#A98AD6]">
              SG Dental Care
            </span>
          </div>

          {/* BLOG GRID - FULL CARD CLICKABLE + REPEATING SCROLL ANIMATION */}

          <motion.div
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredBlogs.map((blog, index) => {
                const Icon = blog.icon;

                return (
                  <motion.article
                    key={blog.id}
                    layout
                    initial={{
                      opacity: 0,
                      y: 10,
                      scale: 0.99,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                    exit={{
                      opacity: 0,
                      y: 20,
                      scale: 0.97,
                      transition: { duration: 0.2 },
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Read article: ${blog.title}`}
                    onClick={() => setSelectedBlog(blog)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        setSelectedBlog(blog);
                      }
                    }}
                    className="group flex h-full cursor-pointer flex-col rounded-3xl border border-[#E8DFF0] bg-white p-6 shadow-[0_8px_30px_rgba(48,36,63,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8E8] hover:shadow-[0_20px_45px_rgba(124,77,204,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C4DCC] sm:p-7"
                  >
                    {/* CATEGORY & READING TIME */}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#E8DFF0] bg-[#F3EEFA] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#7C4DCC]">
                        {blog.category}
                      </span>

                      <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#A69BAC]">
                        <Clock3 size={12} />
                        {blog.readTime}
                      </span>
                    </div>

                    {/* ICON */}

                    <div className="mt-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EEFA] text-[#7C4DCC] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#7C4DCC] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    {/* TITLE */}

                    <h3 className="mt-6 text-lg font-bold leading-snug text-[#30243F] transition-colors group-hover:text-[#7C4DCC]">
                      {blog.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="mt-3 flex-1 text-sm leading-7 text-[#756A80]">
                      {blog.description}
                    </p>

                    {/* READ MORE - INDICATOR ONLY */}

                    <div className="mt-7 inline-flex w-fit items-center gap-2 border-t border-[#E8DFF0] pt-5 text-xs font-bold text-[#7C4DCC] transition-all duration-300 group-hover:gap-3">
                      Read More
                      <ArrowUpRight size={15} />
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* EMPTY STATE */}

          {filteredBlogs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-dashed border-[#CDB8E8] bg-white px-5 py-16 text-center"
            >
              <Search
                size={30}
                className="mx-auto text-[#A98AD6]"
              />

              <h3 className="mt-4 text-lg font-bold text-[#30243F]">
                No articles found
              </h3>

              <p className="mt-2 text-sm text-[#756A80]">
                Try another search term or choose a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-5 rounded-full bg-[#7C4DCC] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ==================================================
          CTA SECTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#2A2033] py-20 sm:py-24">

        {/* GRID BACKGROUND */}

        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(205,184,232,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(205,184,232,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "46px 46px",
          }}
        />

        <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#7C4DCC]/20 blur-[120px]" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="relative mx-auto max-w-3xl px-4 text-center sm:px-6"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#CDB8E8]/15 text-[#CDB8E8]">
            <Heart size={29} />
          </div>

          <h2 className="mt-7 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Have Questions About
            <span className="block text-[#CDB8E8]">
              Your Dental Health?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Reading can help you understand common dental topics.
            For advice about your own dental concerns, speak with
            a dental professional.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#CDB8E8] px-7 py-3.5 text-sm font-semibold text-[#30243F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
          >
            Talk to Our Team
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </section>

      {/* ==================================================
          ARTICLE DETAILS MODAL
      ================================================== */}

      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedBlog(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#1C1424]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.97,
              }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => event.stopPropagation()}
              className="my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E8DFF0] bg-[#FBF9FE] shadow-2xl"
            >
              {/* MODAL HEADER */}

              <div className="relative bg-[#2A2033] px-6 py-8 sm:px-9 sm:py-10">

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
                  onClick={() => setSelectedBlog(null)}
                  aria-label="Close article"
                  className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X size={19} />
                </button>

                <div className="relative">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-[#CDB8E8]/30 bg-[#CDB8E8]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#CDB8E8]">
                      {selectedBlog.category}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-white/55">
                      <Clock3 size={13} />
                      {selectedBlog.readTime}
                    </span>
                  </div>

                  <h2
                    id="blog-modal-title"
                    className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl"
                  >
                    {selectedBlog.title}
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
                    {selectedBlog.description}
                  </p>
                </div>
              </div>

              {/* ARTICLE BODY */}

              <div className="max-h-[60vh] overflow-y-auto px-6 py-7 sm:px-9 sm:py-9">

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7C4DCC]">
                  <BookOpen size={15} />
                  Dental Health Guide
                </div>

                <div className="mt-7 space-y-7">
                  {selectedBlog.content.map((section, index) => (
                    <div key={section.heading}>
                      <div className="flex items-start gap-3">

                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F3EEFA] text-[10px] font-bold text-[#7C4DCC]">
                          0{index + 1}
                        </span>

                        <div>
                          <h3 className="text-base font-bold text-[#30243F]">
                            {section.heading}
                          </h3>

                          <p className="mt-3 text-sm leading-8 text-[#756A80]">
                            {section.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* TAKEAWAY */}

                <div className="mt-9 rounded-2xl border border-[#E8DFF0] bg-[#F3EEFA] p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#7C4DCC]">
                    <Sparkles size={16} />
                    Key Takeaway
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#756A80]">
                    {selectedBlog.takeaway}
                  </p>
                </div>

                <p className="mt-6 text-xs leading-6 text-[#95899D]">
                  This article is for general educational purposes
                  only. It does not replace a professional dental
                  examination, diagnosis or personalised treatment advice.
                </p>

                {/* MODAL CTA */}

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedBlog(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#7C4DCC] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6840B0]"
                  >
                    Contact Us
                    <ArrowUpRight size={16} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelectedBlog(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8DFF0] bg-white px-6 py-3 text-sm font-semibold text-[#756A80] transition hover:border-[#7C4DCC] hover:text-[#7C4DCC]"
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
