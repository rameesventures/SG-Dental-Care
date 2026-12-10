
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  X,
  MessageCircle,
  ChevronRight,
  ArrowLeft,
  RotateCcw,
  MapPin,
  Phone,
  CalendarDays,
  Clock3,
  Sparkles,
  Smile,
  Stethoscope,
  Building2,
  HelpCircle,
  ExternalLink,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919114269114";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=SG+Dental+Care+Aruppukottai+Tamil+Nadu";

const mainMenu = [
  { id: "dental", label: "Dental Help", icon: Smile },
  { id: "treatments", label: "Our Treatments", icon: Stethoscope },
  { id: "clinic", label: "About SG Dental Care", icon: Building2 },
];

const questionGroups = {
  dental: {
    title: "Dental Help",
    description: "Choose a dental concern to know more.",
    questions: [
      {
        label: "What should I do for tooth pain?",
        answer:
          "Tooth pain can happen for different reasons, such as tooth decay or dental infection. Avoid self-medicating and arrange a dental consultation to find the cause.",
      },
      {
        label: "Why do my teeth feel sensitive?",
        answer:
          "Tooth sensitivity may happen when teeth react to hot, cold, sweet or acidic foods. A dentist can examine your teeth and suggest suitable care.",
      },
      {
        label: "Why do my gums bleed?",
        answer:
          "Bleeding gums can be associated with gum inflammation or plaque buildup. A dental check-up can help identify the cause.",
      },
      {
        label: "What should I know about wisdom tooth pain?",
        answer:
          "Wisdom tooth discomfort may occur when the tooth is erupting or there is not enough space. A dental examination is recommended to understand the cause.",
      },
      {
        label: "When should I visit a dentist?",
        answer:
          "If you have persistent pain, swelling, bleeding or discomfort, arrange a dental visit. If you have severe swelling or difficulty breathing or swallowing, seek urgent medical attention.",
      },
    ],
  },

  treatments: {
    title: "Our Treatments",
    description: "Select a treatment to learn about it.",
    questions: [
      {
        label: "Root Canal Treatment",
        answer:
          "Root canal treatment is a dental procedure used to treat infection or damage inside a tooth. The dentist examines the tooth and explains whether this treatment is suitable.",
      },
      {
        label: "Braces & Teeth Alignment",
        answer:
          "Braces and orthodontic treatments help correct the alignment of teeth and bite. The suitable treatment depends on an individual dental assessment.",
      },
      {
        label: "Dental Cleaning",
        answer:
          "Professional dental cleaning helps remove plaque and hardened deposits from teeth. Your dentist can recommend how often you need cleaning.",
      },
      {
        label: "Tooth Filling",
        answer:
          "A dental filling is used to restore a tooth affected by decay or minor damage. The dentist checks the tooth and decides the appropriate treatment.",
      },
      {
        label: "Wisdom Tooth Care",
        answer:
          "Wisdom tooth care includes examining the position and condition of wisdom teeth. Treatment depends on symptoms and the dental examination.",
      },
      {
        label: "Gum Care",
        answer:
          "Gum care focuses on maintaining healthy gums and addressing gum-related concerns. Your dentist can recommend care based on your gum condition.",
      },
      {
        label: "General Dental Care",
        answer:
          "General dental care includes routine dental examinations, preventive advice and treatment for common dental concerns.",
      },
    ],
  },

  clinic: {
    title: "About SG Dental Care",
    description: "Here are some details about our clinic.",
    questions: [
      {
        label: "Who is the dentist at SG Dental Care?",
        answer:
          "Our dentist is Dr. S. Gayathri, BDS.",
      },
      {
        label: "Where is SG Dental Care located?",
        answer:
          "SG Dental Care is located in Aruppukottai, Tamil Nadu.",
        link: { label: "View clinic location", href: MAPS_URL },
      },
      {
        label: "What are the clinic working days?",
        answer:
          "SG Dental Care is open Monday to Saturday. Please contact the clinic to confirm appointment availability and timings.",
      },
      {
        label: "What treatments are available?",
        answer:
          "Our listed dental services include Root Canal Treatment, Braces & Teeth Alignment, Dental Cleaning, Tooth Filling, Wisdom Tooth Care, Gum Care and General Dental Care.",
      },
      {
        label: "How can I contact the clinic?",
        answer:
          "You can call or WhatsApp SG Dental Care at +91 94454 41189.",
        link: { label: "Chat on WhatsApp", href: WHATSAPP_URL },
      },
      {
        label: "How can I book an appointment?",
        answer:
          "You can contact our clinic through WhatsApp or use the appointment form on our Contact page.",
        link: { label: "Book an appointment", href: "/contact", internal: true },
      },
    ],
  },
};

const initialMessage = {
  id: 1,
  role: "bot",
  text: "Hi there! 👋 Welcome to SG Dental Care. I'm Dentee AI. How can I help you today?",
  options: mainMenu.map((item) => ({
    label: item.label,
    action: item.id,
    icon: item.icon,
  })),
};

export default function DenteeAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [activeGroup, setActiveGroup] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const addBotMessage = (text, extra = {}) => {
    setMessages((current) => [
      ...current,
      {
        id: Date.now() + Math.random(),
        role: "bot",
        text,
        ...extra,
      },
    ]);
  };

  const addUserMessage = (text) => {
    setMessages((current) => [
      ...current,
      {
        id: Date.now() + Math.random(),
        role: "user",
        text,
      },
    ]);
  };

  const showMainMenu = () => {
    setActiveGroup(null);
    addBotMessage("What would you like to know about?", {
      options: mainMenu.map((item) => ({
        label: item.label,
        action: item.id,
        icon: item.icon,
      })),
    });
  };

  const handleOptionClick = (option) => {
    if (option.action === "restart") {
      setMessages([
        {
          ...initialMessage,
          id: Date.now(),
        },
      ]);
      setActiveGroup(null);
      return;
    }

    if (option.action === "main") {
      addUserMessage("Main menu");
      showMainMenu();
      return;
    }

    const group = questionGroups[option.action];

    if (group) {
      addUserMessage(option.label);
      setActiveGroup(option.action);

      addBotMessage(group.description, {
        options: group.questions.map((question, index) => ({
          label: question.label,
          action: `question-${option.action}-${index}`,
        })),
        showMainMenu: true,
      });
      return;
    }

    if (option.action?.startsWith("question-")) {
      const [, groupId, questionIndex] = option.action.split("-");
      const question = questionGroups[groupId]?.questions[Number(questionIndex)];

      if (!question) return;

      addUserMessage(question.label);
      setActiveGroup(groupId);

      addBotMessage(question.answer, {
        link: question.link,
        showMainMenu: true,
        showBack: true,
      });
      return;
    }
  };

  const goBack = () => {
    if (!activeGroup) {
      showMainMenu();
      return;
    }

    const group = questionGroups[activeGroup];

    addBotMessage(group.description, {
      options: group.questions.map((question, index) => ({
        label: question.label,
        action: `question-${activeGroup}-${index}`,
      })),
      showMainMenu: true,
    });
  };

  const resetChat = () => {
    setMessages([
      {
        ...initialMessage,
        id: Date.now(),
      },
    ]);
    setActiveGroup(null);
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close Dentee AI" : "Open Dentee AI"}
        className="fixed bottom-5 right-5 z-999 flex h-14 w-14 items-center justify-center rounded-full bg-[#7C4DCC] text-white shadow-xl shadow-violet-900/25 transition hover:bg-[#6840B0] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <MessageCircle size={27} />
        )}
        {!isOpen && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[10px] font-bold text-white">
            1
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            aria-label="Dentee AI chat window"
            className="fixed bottom-22.5 right-3 z-998 flex h-[min(680px,calc(100dvh-120px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-[24px] border border-[#E8DFF0] bg-white shadow-2xl shadow-[#30243F]/20 sm:bottom-28 sm:right-7"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-[#30243F] px-5 py-4 text-white">
              <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#7C4DCC]/30 blur-2xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                    <Bot size={25} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold tracking-wide">
                      Dentee AI
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      SG Dental Care Assistant
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={resetChat}
                    aria-label="Restart chat"
                    title="Restart chat"
                    className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                    className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <X size={19} />
                  </button>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-[#FBF9FE] px-4 py-5">
              <div className="text-center">
                <span className="rounded-full bg-[#F3EEFA] px-3 py-1 text-[10px] font-medium text-[#756A80]">
                  YOUR DENTAL CARE ASSISTANT
                </span>
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2 ${message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  {message.role === "bot" && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#7C4DCC] text-white">
                      <Bot size={17} />
                    </div>
                  )}

                  <div
                    className={`max-w-[84%] ${message.role === "user" ? "items-end" : "items-start"
                      } flex flex-col`}
                  >
                    <div
                      className={`rounded-2xl px-3.5 py-3 text-[13px] leading-6 ${message.role === "user"
                          ? "rounded-tr-sm bg-[#7C4DCC] text-white"
                          : "rounded-tl-sm border border-[#E8DFF0] bg-white text-[#30243F] shadow-sm"
                        }`}
                    >
                      {message.text}
                    </div>

                    {message.link && (
                      <a
                        href={message.link.href}
                        target={message.link.internal ? undefined : "_blank"}
                        rel={message.link.internal ? undefined : "noreferrer"}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#F3EEFA] px-3 py-2 text-xs font-semibold text-[#6840B0] transition hover:bg-[#E8DDF7]"
                      >
                        {message.link.label}
                        <ExternalLink size={13} />
                      </a>
                    )}

                    {message.options && (
                      <div className="mt-2 flex w-full flex-col gap-2">
                        {message.options.map((option) => {
                          const OptionIcon = option.icon;

                          return (
                            <button
                              key={option.action}
                              type="button"
                              onClick={() => handleOptionClick(option)}
                              className="group flex w-full items-center justify-between gap-2 rounded-xl border border-[#E8DFF0] bg-white px-3 py-2.5 text-left text-xs font-medium text-[#30243F] shadow-sm transition hover:border-[#CDB8E8] hover:bg-[#F3EEFA]"
                            >
                              <span className="flex items-center gap-2">
                                {OptionIcon && (
                                  <OptionIcon
                                    size={16}
                                    className="shrink-0 text-[#7C4DCC]"
                                  />
                                )}
                                {option.label}
                              </span>
                              <ChevronRight
                                size={15}
                                className="shrink-0 text-[#9B8BAA] transition group-hover:translate-x-0.5 group-hover:text-[#7C4DCC]"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {message.showBack && (
                      <button
                        type="button"
                        onClick={goBack}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C4DCC] hover:text-[#30243F]"
                      >
                        <ArrowLeft size={14} />
                        Back to questions
                      </button>
                    )}

                    {message.showMainMenu && (
                      <button
                        type="button"
                        onClick={() => {
                          addUserMessage("Main menu");
                          showMainMenu();
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C4DCC] hover:text-[#30243F]"
                      >
                        <RotateCcw size={13} />
                        Main menu
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <div ref={chatEndRef} />
            </div>

            {/* Footer */}
            <div className="border-t border-[#E8DFF0] bg-white px-4 py-3">
              <div className="mb-2 flex items-center justify-center gap-1.5 text-[10px] text-[#9B8BAA]">
                <Sparkles size={12} className="text-[#7C4DCC]" />
                Choose a question to get started
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+919114269114"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E8DFF0] py-2.5 text-xs font-semibold text-[#30243F] transition hover:bg-[#F3EEFA]"
                >
                  <Phone size={14} className="text-[#7C4DCC]" />
                  Call Clinic
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#7C4DCC] py-2.5 text-xs font-semibold text-white transition hover:bg-[#6840B0]"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </div>

              <p className="mt-2 text-center text-[9px] leading-4 text-[#9B8BAA]">
                General information only. Please consult a dentist for
                diagnosis and treatment advice.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
