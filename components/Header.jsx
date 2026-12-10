"use client";

import React from "react";
import Logo from "./Logo";
import Navbar from "./Navbar";
import Link from "next/link";
import { RiPhoneFill } from "react-icons/ri";
import { motion } from "framer-motion";
import MobileNavbar from "./MobileNavbar";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-white shadow-2xl">
            <div
                className="
                    mx-auto
                    flex w-full max-w-7xl
                    items-center
                    justify-between
                    px-4 py-2
                "
            >
                {/* LOGO */}
                <div className="shrink-0">
                    <Logo />
                </div>

                {/* DESKTOP NAVBAR */}
                <Navbar />

                {/* DESKTOP ACTIONS */}
                <div className="hidden items-center gap-3 md:flex">
                    {/* Phone Button */}
                    <Link
                        href="tel:+919114269114"
                        className="
                            group
                            flex items-center gap-2
                            rounded-full
                            border border-[#DDD5E4]
                            bg-white
                            px-5 py-2.5
                            text-sm font-medium
                            text-[#2F2735]
                            transition-all duration-300
                            hover:border-[#BFA9D2]
                            hover:shadow-[0_6px_20px_rgba(109,63,169,0.10)]
                        "
                    >
                        <RiPhoneFill
                            className="
                                text-[17px]
                                text-[#6D3FA9]
                                transition-transform duration-300
                                group-hover:rotate-12
                            "
                        />

                        <span>9114 26 9114</span>
                    </Link>

                    {/* Appointment Button */}
                    <Link href="/contact">
                        <motion.div
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 20,
                            }}
                            className="
                                flex items-center
                                rounded-full
                                bg-[#30243F]
                                px-6 py-2.5
                                text-sm font-semibold
                                text-white
                                shadow-[0_8px_25px_rgba(0,0,0,0.12)]
                                transition-all duration-300
                                hover:bg-[#6D3FA9]
                                hover:shadow-[0_8px_25px_rgba(109,63,169,0.25)]
                            "
                        >
                            Book Appointment
                        </motion.div>
                    </Link>
                </div>

                {/* MOBILE */}
                <div className="md:hidden">
                    <MobileNavbar />
                </div>
            </div>
        </header>
    );
};

export default Header;