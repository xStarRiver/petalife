"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"
import { Camera, Radio, Users } from "lucide-react"

export function About() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    const roadmapIcons = [Camera, Radio, Users]

    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 bg-[#FEAD18]/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Founder's Story Section */}
                <div className="group relative bg-[#f3f3f3] border border-white/60 shadow-[0_2px_24px_rgba(0,0,0,0.02)] rounded-[2.5rem] p-8 lg:p-12 overflow-hidden">
                    {/* Hover Glow Effect */}
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-20 -top-20 h-80 w-80 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                    />

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-zinc-900 bg-white ring-1 ring-zinc-200 shadow-sm mb-8">
                                <span className="mr-2">📖</span> {t.about.foundersStory.title}
                            </div>
                            <h2 className="text-3xl lg:text-5xl font-bold tracking-tighter text-zinc-900 mb-8">
                                {t.about.foundersStory.title}
                            </h2>
                            <div className="space-y-6 text-lg text-zinc-600 leading-relaxed font-light">
                                <p>
                                    {t.about.foundersStory.content1}
                                </p>
                                <p>
                                    {t.about.foundersStory.content2}
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl ring-1 ring-zinc-900/10 transform rotate-2 hover:rotate-0 transition-transform duration-500 ease-out bg-zinc-100">
                                <img
                                    src="/assets/aboutus.png"
                                    alt="About Us - Petalife"
                                    className="w-full h-full object-contain"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>
                            {/* Decorative offset card */}
                            <div className="absolute top-4 left-4 w-full h-full rounded-3xl border-2 border-[#FEAD18]/20 -z-10 rounded-tr-[4rem]" />
                        </motion.div>
                    </div>
                </div>

                {/* Our Vision Section */}
                <div className="mt-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <div className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-[#FEAD18] bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 mb-6">
                            💡 {t.about.ourVision.title}
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tighter text-zinc-900 mb-6">
                            {t.about.ourVision.intro}
                        </h2>
                        <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
                            {t.about.ourVision.roadmapIntro}
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 mb-24">
                        {t.about.ourVision.roadmap.map((item, index) => {
                            const Icon = roadmapIcons[index] || Users
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="group bg-white rounded-3xl p-8 shadow-sm ring-1 ring-zinc-100 hover:shadow-2xl hover:shadow-[#FEAD18]/10 transition-all duration-300 relative overflow-hidden"
                                >
                                    {/* Card Background Blur */}
                                    <div className="absolute -right-10 -top-10 h-32 w-32 bg-[#FEAD18]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="h-14 w-14 rounded-2xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center mb-6 text-[#FEAD18] group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="h-7 w-7" />
                                    </div>
                                    <p className="text-zinc-700 font-medium leading-relaxed relative z-10">
                                        {item}
                                    </p>
                                </motion.div>
                            )
                        })}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto relative"
                    >
                        {/* Quote Decoration */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl text-[#FEAD18]/10 font-serif leading-none">
                            &ldquo;
                        </div>
                        <blockquote className="text-2xl md:text-3xl font-medium text-zinc-900 italic relative z-10">
                            "{t.about.ourVision.conclusion}"
                        </blockquote>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
