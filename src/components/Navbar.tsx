"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, Button } from "@heroui/react"
import { Download, Menu, X } from "lucide-react"
import { AnimatedButton } from "@/components/ui/animated-button"
import { AnnouncementBar } from "@/components/AnnouncementBar"
import Image from "next/image"
import { LanguageSelector } from "@/components/LanguageSelector"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

export function Navbar() {
    const { language } = useLanguage()
    const t = useTranslation(language)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const navItems = [
        { name: t.navbar.features, href: "/#features" },
        { name: t.navbar.about, href: "/about" },
        { name: t.navbar.media, href: "/media" },
    ]

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false)
    }

    return (
        <>
            {/* Crowdfunding announcement bar — pinned above the floating navbar */}
            <AnnouncementBar />

            {/* Navbar sits below the announcement bar (--announcement-bar-h + 1.5rem gap) */}
            <div className="fixed top-[calc(var(--announcement-bar-h)+1.5rem)] inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
                <motion.nav
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="pointer-events-auto flex items-center justify-between gap-3 w-full max-w-4xl border border-black/5 pl-6 pr-2 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-md"
                >
                    {/* Left: Logo */}
                    <div className="flex items-center gap-2">
                        <Link href="/" className="hover:opacity-80 transition-opacity">
                            <Image src="/assets/logo.png" alt="Petalife Logo" width={120} height={48} className="object-contain h-10 w-auto" />
                        </Link>
                    </div>

                    {/* Center: Nav Menu (Desktop) */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/50 rounded-full transition-all"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right: Buttons */}
                    <div className="flex items-center gap-2">
                        {/* Language Selector - Desktop */}
                        <div className="hidden md:block">
                            <LanguageSelector />
                        </div>

                        <motion.div whileHover={{ y: -2 }} className="hidden sm:block">
                            <Link href="/#download">
                                <AnimatedButton className="font-medium text-sm">
                                    {t.navbar.downloadApp}
                                </AnimatedButton>
                            </Link>
                        </motion.div>

                        <motion.button
                            whileHover={{ rotate: 15 }}
                            onClick={toggleMobileMenu}
                            className="md:hidden size-10 rounded-full border border-zinc-200 bg-white shadow-sm flex items-center justify-center hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-5 h-5 text-zinc-700" />
                            ) : (
                                <Menu className="w-5 h-5 text-zinc-700" />
                            )}
                        </motion.button>
                    </div>
                </motion.nav>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-[calc(var(--announcement-bar-h)+6rem)] inset-x-4 z-40 md:hidden"
                    >
                        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-zinc-200 overflow-hidden">
                            <div className="flex flex-col p-4 gap-2">
                                {navItems.map((item, index) => (
                                    <motion.div
                                        key={item.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={closeMobileMenu}
                                            className="block px-4 py-3 text-base font-medium text-zinc-700 hover:text-[#FEAD18] hover:bg-zinc-50 rounded-xl transition-all"
                                        >
                                            {item.name}
                                        </Link>
                                    </motion.div>
                                ))}
                                <div className="border-t border-zinc-100 mt-2 pt-4 space-y-3">
                                    {/* Language Selector - Mobile */}
                                    <div className="px-4">
                                        <LanguageSelector />
                                    </div>
                                    <Link href="/#download" onClick={closeMobileMenu} className="block">
                                        <AnimatedButton className="w-full font-medium text-sm justify-center">
                                            {t.navbar.downloadApp}
                                        </AnimatedButton>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Backdrop */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeMobileMenu}
                        className="fixed inset-0 bg-black/20 z-30 md:hidden"
                    />
                )}
            </AnimatePresence>
        </>
    )
}

