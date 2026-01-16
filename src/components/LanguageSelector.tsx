"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Globe, Check } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { useLanguage, Language } from "@/contexts/LanguageContext"

const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: 'EN' },
    { code: 'zh-TW', label: '繁體中文', flag: '中' },
]

export function LanguageSelector() {
    const { language, setLanguage } = useLanguage()
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const currentLang = languages.find(l => l.code === language)

    return (
        <div className="relative" ref={dropdownRef}>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1.5 px-4 h-10 rounded-full border border-black/5 bg-white/80 backdrop-blur-md text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:border-black/10 transition-colors shadow-sm"
            >
                <Globe className="w-4 h-4 text-zinc-500" />
                <span>{currentLang?.flag}</span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-40 bg-white rounded-xl border border-zinc-200 shadow-lg overflow-hidden z-50"
                    >
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code)
                                    setIsOpen(false)
                                }}
                                className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${language === lang.code
                                    ? 'bg-zinc-100 text-zinc-900 font-medium'
                                    : 'text-zinc-600 hover:bg-zinc-50'
                                    }`}
                            >
                                <span>{lang.label}</span>
                                {language === lang.code && (
                                    <Check className="w-4 h-4 text-[#FEAD18]" />
                                )}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
