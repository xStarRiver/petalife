"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"
import Image from "next/image"

export function CTA() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    return (
        <section id="download" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="bg-zinc-900 rounded-[2.5rem] overflow-hidden relative">
                {/* Mobile: flex column, Desktop: grid */}
                <div className="flex flex-col lg:grid lg:grid-cols-12 items-center">

                    {/* Text Content - always on top on mobile */}
                    <div className="lg:col-span-6 p-8 lg:p-16 flex flex-col justify-center relative z-10">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
                        >
                            {t.cta.title}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-zinc-400 text-lg mb-10 max-w-md leading-relaxed"
                        >
                            {t.cta.description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex flex-wrap gap-4"
                        >
                            {/* App Store Button */}
                            <a
                                href="https://apps.apple.com/hk/app/petalife/id6748324822?l=en-GB"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-transform hover:scale-105"
                            >
                                <Image
                                    src="/app-store.svg"
                                    alt="Download on the App Store"
                                    width={140}
                                    height={42}
                                    className="h-[42px] w-auto"
                                />
                            </a>

                            {/* Google Play Button */}
                            <a
                                href="https://play.google.com/store/apps/details?id=com.petalife.petalife"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-transform hover:scale-105"
                            >
                                <Image
                                    src="/google-play.svg"
                                    alt="Get it on Google Play"
                                    width={140}
                                    height={42}
                                    className="h-[42px] w-auto"
                                />
                            </a>
                        </motion.div>
                    </div>

                    {/* Phone Image - below text on mobile, half cut off */}
                    <div className="lg:col-span-6 relative h-[280px] sm:h-[320px] lg:h-[500px] flex items-start lg:items-end justify-center lg:justify-end w-full">
                        {/* Background Glow */}
                        <div className="absolute top-0 lg:top-1/2 left-1/2 -translate-x-1/2 lg:-translate-y-1/3 w-[300px] sm:w-[400px] lg:w-[500px] h-[300px] sm:h-[400px] lg:h-[500px] bg-[#FEAD18]/15 blur-[80px] sm:blur-[100px] lg:blur-[120px] rounded-full pointer-events-none" />

                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10 lg:mr-16 lg:-mb-40"
                        >
                            {/* Phone Frame */}
                            <div className="relative w-[200px] sm:w-[240px] lg:w-[300px] h-[400px] sm:h-[480px] lg:h-[600px] bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-[2rem] sm:rounded-[2.5rem] p-1.5 sm:p-2 shadow-2xl">
                                {/* Phone frame notch */}
                                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-16 sm:w-20 h-1 bg-zinc-700 rounded-b-lg" />

                                {/* Screen */}
                                <div className="w-full h-full bg-black rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden relative">
                                    <div className="w-full h-full overflow-hidden">
                                        <Image
                                            src="/assets/cta-stool-report.jpg"
                                            alt="Petalife app stool analysis report showing Bristol type, shape, colour, firmness and an AI overall score"
                                            fill
                                            sizes="(max-width: 640px) 200px, (max-width: 1024px) 240px, 300px"
                                            className="object-cover object-top"
                                        />
                                    </div>
                                </div>

                                {/* Side buttons */}
                                <div className="hidden sm:block absolute right-[-2px] top-28 w-[3px] h-8 bg-zinc-700 rounded-l" />
                                <div className="hidden sm:block absolute right-[-2px] top-40 w-[3px] h-12 bg-zinc-700 rounded-l" />
                                <div className="hidden sm:block absolute left-[-2px] top-32 w-[3px] h-16 bg-zinc-700 rounded-r" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
