"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

export function FAQ() {
    const { language } = useLanguage()
    const t = useTranslation(language)
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    const toggleIndex = (index: number) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section id="faq" className="py-24 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
                    {/* Left Column - Header */}
                    <div className="lg:col-span-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-6">
                                {t.faq.title}
                            </h2>
                            <p className="text-xl text-zinc-500 mb-8">
                                {t.faq.subtitle}
                            </p>

                            <div className="hidden lg:block p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                                <h3 className="font-semibold text-zinc-900 mb-2">{t.faq.footer.title}</h3>
                                <p className="text-zinc-600 mb-4 text-sm">{t.faq.footer.subtitle}</p>
                                <a href={`mailto:${t.faq.footer.email}`} className="text-[#FEAD18] font-medium hover:underline">
                                    {t.faq.footer.email}
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Accordion Items */}
                    <div className="lg:col-span-8">
                        <div className="space-y-4">
                            {t.faq.items.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="border-b border-zinc-200 last:border-0"
                                >
                                    <button
                                        onClick={() => toggleIndex(index)}
                                        className="flex items-center justify-between w-full py-6 text-left group"
                                    >
                                        <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-[#FEAD18]' : 'text-zinc-900 group-hover:text-zinc-600'}`}>
                                            {item.question}
                                        </span>
                                        <motion.div
                                            animate={{ rotate: openIndex === index ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className={`flex-shrink-0 ml-4 ${openIndex === index ? 'text-[#FEAD18]' : 'text-zinc-400'}`}
                                        >
                                            <ChevronDown className="w-5 h-5" />
                                        </motion.div>
                                    </button>
                                    <AnimatePresence>
                                        {openIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <p className="pb-6 text-zinc-600 leading-relaxed">
                                                    {item.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>

                        {/* Mobile Footer */}
                        <div className="lg:hidden mt-12 p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                            <h3 className="font-semibold text-zinc-900 mb-2">{t.faq.footer.title}</h3>
                            <p className="text-zinc-600 mb-4 text-sm">{t.faq.footer.subtitle}</p>
                            <a href={`mailto:${t.faq.footer.email}`} className="text-[#FEAD18] font-medium hover:underline">
                                {t.faq.footer.email}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
