"use client";

import React from "react";
import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "./ui/sheet";
import { AlignJustify } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const MobileNavbar = () => {
    const Links = [
        { path: "/", name: "Home" },
        { path: "/about", name: "About" },
        { path: "/services", name: "Services" },
        {path: "/blogs", name: "Blogs"},
        { path: "/contact", name: "Contact" },
    ];

    const path = usePathname();

    return (
        <Sheet>
            {/* MOBILE MENU BUTTON */}
            <SheetTrigger
                className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    text-[#3B2B43]
                    transition-all duration-300
                    hover:bg-[#F3EEFA]
                    hover:text-[#6D3FA9]
                    md:hidden
                "
            >
                <AlignJustify className="h-6 w-6" />
            </SheetTrigger>

            {/* MOBILE SHEET */}
            <SheetContent
                side="right"
                className="
                    w-75
                    border-l border-[#E8DFF0]
                    bg-white/95
                    p-0
                    backdrop-blur-2xl
                "
            >
                <SheetTitle className="sr-only">
                    SG Dental Care Mobile Navigation
                </SheetTitle>

                {/* MAIN CONTENT */}
                <div
                    className="
                        flex h-full
                        flex-col
                        items-center
                    "
                >
                    {/* LOGO */}
                    <div className="mt-8 flex w-full justify-center">
                        <Logo />
                    </div>

                    {/* NAVIGATION */}
                    <nav
                        className="
                            mt-12
                            flex
                            w-full
                            flex-col
                            items-center
                            gap-3
                        "
                    >
                        {Links.map((link) => {
                            const isActive = link.path === path;

                            return (
                                <Link
                                    href={link.path}
                                    key={link.path}
                                    className="
                                        relative
                                        inline-flex
                                        w-fit
                                        items-center
                                        justify-center
                                        rounded-full
                                        px-6 py-3
                                        text-base
                                        font-medium
                                        text-[#3B2B43]
                                    "
                                >
                                    {/* ACTIVE LIQUID GLASS */}
                                    {isActive && (
                                        <motion.span
                                            layoutId="mobileLiquidTab"
                                            className="
                                                absolute inset-0
                                                rounded-full
                                                border border-white/80
                                                bg-[#EEE5F7]/90
                                                shadow-[0_6px_24px_rgba(109,63,169,0.14)]
                                                backdrop-blur-xl
                                            "
                                            transition={{
                                                type: "spring",
                                                stiffness: 450,
                                                damping: 30,
                                                mass: 0.6,
                                            }}
                                        >
                                            {/* Glass reflection */}
                                            <span
                                                className="
                                                    absolute
                                                    left-[20%]
                                                    top-0.5
                                                    h-0.5
                                                    w-[60%]
                                                    rounded-full
                                                    bg-white/90
                                                    blur-[1px]
                                                "
                                            />

                                            {/* Soft glow */}
                                            <span
                                                className="
                                                    absolute inset-0
                                                    rounded-full
                                                    bg-white/20
                                                    blur-md
                                                "
                                            />
                                        </motion.span>
                                    )}

                                    {/* NAV TEXT */}
                                    <motion.span
                                        animate={{
                                            color: isActive
                                                ? "#6D3FA9"
                                                : "#3B2B43",
                                            scale: isActive ? 1.02 : 1,
                                        }}
                                        transition={{
                                            duration: 0.2,
                                            ease: "easeOut",
                                        }}
                                        className="
                                            relative z-10
                                            whitespace-nowrap
                                        "
                                    >
                                        {link.name}
                                    </motion.span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNavbar;