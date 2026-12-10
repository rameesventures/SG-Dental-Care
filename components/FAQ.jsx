"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

const FAQ = () => {
  const faqs = [
    {
      question: "What dental treatments do you offer?",
      answer:
        "We provide complete dental care for common dental concerns, including teeth cleaning, fillings, root canal treatment, braces and teeth alignment, gum care, wisdom tooth concerns and other general dental treatments. Your treatment options will depend on your individual dental condition.",
    },
    {
      question: "How do I know which treatment is right for me?",
      answer:
        "Every patient's dental condition is different. During your consultation, we assess your concern, explain the problem clearly and discuss suitable treatment options so you can make an informed decision about your dental care.",
    },
    {
      question: "Do you provide braces treatment?",
      answer:
        "Yes. Braces treatment is planned based on your teeth alignment, spacing and bite. Before starting treatment, we evaluate your dental condition and explain the expected treatment process, duration and available options.",
    },
    {
      question: "Will the treatment be painful?",
      answer:
        "Our approach focuses on making dental treatment as comfortable as possible. The level of discomfort depends on the procedure and individual patient. Before treatment, we explain what you can expect so you feel prepared and comfortable.",
    },
    {
      question: "How often should I get my teeth cleaned?",
      answer:
        "The recommended frequency depends on your oral health, gum condition, plaque or tartar buildup and daily oral hygiene. During your dental check-up, we can recommend a cleaning schedule appropriate for your needs.",
    },
    {
      question: "Do you provide Root Canal Treatment?",
      answer:
        "Yes. Root canal treatment may be recommended when the inside of a tooth becomes infected or severely damaged. The goal is to treat the affected tooth and preserve it whenever appropriate.",
    },
    {
      question: "Do you offer flexible EMI options?",
      answer:
        "Flexible EMI options may be available depending on the treatment and applicable terms. If treatment cost is a concern, discuss it with our team so we can explain the available payment options and help you plan your treatment.",
    },
    {
      question: "Can I understand the treatment cost before starting?",
      answer:
        "Yes. We believe patients should understand their treatment plan and expected cost before proceeding. After assessment, the suitable treatment options, expected process and applicable charges can be discussed clearly with you.",
    },
    {
      question: "Do you treat nervous or anxious dental patients?",
      answer:
        "Yes. We understand that some patients may feel nervous or hesitant about dental treatment. We focus on clear communication, gentle care and a comfortable treatment experience so you can feel more confident throughout your visit.",
    },
    {
      question: "How can I book a dental appointment?",
      answer:
        "You can contact SG Dental Care through WhatsApp or our contact page. Share your dental concern and preferred appointment time, and our team can guide you through the next steps.",
    },
  ];

  return (
    <section
      className="
        w-full
        bg-[#FBF9FE]
        px-4 py-14
        sm:px-6 sm:py-16
        lg:px-8 lg:py-20
      "
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-8 sm:mb-10">

          <div
            className="
              mb-4 inline-flex items-center gap-2
              rounded-full
              border border-[#E8DFF0]
              bg-white
              px-4 py-2
              text-[10px] font-medium
              uppercase tracking-[0.16em]
              text-[#7C4DCC]
              sm:text-xs
            "
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C4DCC]" />
            Got Questions?
          </div>

          <h2
            className="
              font-heading
              text-3xl font-semibold
              tracking-tight
              text-[#30243F]
              sm:text-4xl
            "
          >
            Frequently Asked{" "}
            <span className="text-[#7C4DCC]">
              Questions.
            </span>
          </h2>

          <p
            className="
              mt-3 max-w-2xl
              text-sm leading-6
              text-[#756A80]
              sm:text-[15px]
            "
          >
            Everything you need to know about our dental treatments,
            braces, treatment planning, payment options and appointments.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="border-b border-[#E8DFF0]"
            >
              <AccordionTrigger
                className="
                  gap-4 py-5
                  text-left
                  text-sm font-semibold
                  text-[#30243F]
                  hover:no-underline
                  hover:text-[#7C4DCC]
                  sm:text-base
                "
              >
                <span className="flex items-start gap-3">

                  {/* Number */}
                  <span
                    className="
                      mt-0.5 shrink-0
                      text-[#9A7AB8]
                    "
                  >
                    {String(index + 1).padStart(2, "0")}.
                  </span>

                  <span>
                    {faq.question}
                  </span>

                </span>
              </AccordionTrigger>

              <AccordionContent
                className="
                  pb-5 pl-10
                  text-sm leading-7
                  text-[#756A80]
                "
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Bottom CTA */}
        <div
          className="
            mt-8
            rounded-2xl
            border border-[#E8DFF0]
            bg-white
            p-5
            sm:mt-10
            sm:flex sm:items-center
            sm:justify-between
            sm:gap-6
            sm:p-7
          "
        >
          <div>
            <h3
              className="
                font-heading
                text-xl font-medium
                text-[#30243F]
              "
            >
              Still have questions?
            </h3>

            <p
              className="
                mt-1
                text-sm leading-6
                text-[#756A80]
              "
            >
              Talk to us about your dental concern and treatment options.
            </p>
          </div>

          <Link
            href="https://wa.me/919114269114"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-4
              inline-flex h-11
              items-center justify-center
              gap-2
              rounded-lg
              bg-[#30243F]
              px-5
              text-sm font-medium
              text-white
              transition-all duration-300
              hover:bg-[#7C4DCC]
              sm:mt-0
            "
          >
            <MessageCircle className="size-4" />
            Contact Us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FAQ;