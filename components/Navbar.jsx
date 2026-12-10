"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const Links = [
    { path: "/", name: "Home" },
    { path: "/about", name: "About" },
    { path: "/services", name: "Services" },
    { path: "/blogs", name: "Blogs" },
    { path: "/contact", name: "Contact" },
  ];

  const path = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/70 bg-white/50 p-1.5 shadow-[0_8px_30px_rgba(109,63,169,0.08)] backdrop-blur-xl">
      {Links.map((link) => {
        const isActive = link.path === path;

        return (
          <Link
            href={link.path}
            key={link.path}
            className="relative px-5 py-2.5 text-sm font-medium text-[#3B2B43]"
          >
            {isActive && (
              <motion.div
                layoutId="iosLiquidTab"
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 30,
                  mass: 0.65,
                }}
                className="
                  absolute inset-0
                  rounded-full
                  bg-[#EDE4F7]/90
                  backdrop-blur-xl
                  border border-white/80
                  shadow-[0_4px_20px_rgba(109,63,169,0.12)]
                "
              >
                {/* Liquid highlight */}
                <motion.div
                  layoutId="liquidHighlight"
                  className="
                    absolute
                    left-[15%]
                    top-0.5
                    h-0.5
                    w-[55%]
                    rounded-full
                    bg-white/80
                    blur-[1px]
                  "
                />
              </motion.div>
            )}

            <motion.span
              animate={{
                color: isActive ? "#6D3FA9" : "#3B2B43",
                scale: isActive ? 1 : 0.98,
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
              className="relative z-10 block"
            >
              {link.name}
            </motion.span>
          </Link>
        );
      })}
    </nav>
  );
};

export default Navbar;