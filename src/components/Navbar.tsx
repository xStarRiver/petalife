"use client"

import { motion } from "framer-motion"
import { Link, Button } from "@heroui/react"
import { Download, Menu } from "lucide-react"
import { AnimatedButton } from "@/components/ui/animated-button"
import Image from "next/image"
import { LanguageSelector } from "@/components/LanguageSelector"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

export function Navbar() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    const navItems = [
        { name: t.navbar.features, href: "/#features" },
        { name: t.navbar.about, href: "/about" },
        { name: t.navbar.media, href: "/media" },
    ]

    return (
        <div className="fixed top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="pointer-events-auto flex items-center justify-between gap-3 w-full max-w-4xl border border-black/5 pl-6 pr-2 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-md"
            >
                {/* Left: Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="hover:opacity-80 transition-opacity">
                        <Image src="/logo.png" alt="Petalife Logo" width={120} height={48} className="object-contain h-10 w-auto" />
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
                    <motion.div whileHover={{ y: -2 }}>
                        <Link href="#">
                            <AnimatedButton className="font-medium text-sm">
                                {t.navbar.downloadApp}
                            </AnimatedButton>
                        </Link>
                    </motion.div>

                    <motion.button
                        whileHover={{ rotate: 15 }}
                        className="md:hidden size-10 rounded-full border border-zinc-200 bg-white shadow-sm flex items-center justify-center hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
                    >
                        <Menu className="w-5 h-5 text-zinc-700" />
                    </motion.button>
                </div>
            </motion.nav>
        </div>
    )
}
