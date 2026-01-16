"use client"

import { Button } from "@heroui/react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Ratings } from "@/components/Ratings"
import { Marquee } from "@/components/magicui/marquee"
import { BorderBeam } from "@/components/magicui/border-beam"
import { useParallax } from "@/hooks/useParallax"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

const partners = [
    { name: "HKSTP", logo: "/assets/HKSTP.png", className: "h-12 w-auto" },
    { name: "ICT Award", logo: "/assets/ICT_award.png", className: "h-12 w-auto scale-110" },
    { name: "SUE", logo: "/assets/SUElogo-png.webp", className: "h-10 w-auto" },
    { name: "Airwallex", logo: "/assets/Airwallex.png", className: "h-8 w-auto" },
]

export function Hero() {
    const { scrollY } = useScroll();
    const { TranslateY } = useParallax(scrollY, -300);
    const isDesktop = useMediaQuery("(min-width: 768px)");
    const { language } = useLanguage()
    const t = useTranslation(language)

    return (
        <section className="pt-32 pb-6 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto overflow-hidden font-sans">
            <div className="grid lg:grid-cols-12 gap-5 mt-5">

                {/* Left Column - Grey Box */}
                <div className="lg:col-span-7 flex flex-col justify-center bg-[#f3f3f3] border border-white/60 shadow-[0_2px_24px_rgba(0,0,0,0.02)] rounded-[2.5rem] p-8 lg:p-10 relative z-[9]">
                    <div className="w-full flex justify-start mb-6">
                        <div className="bg-white/80 backdrop-blur rounded-full pl-1 pr-4 py-1 flex gap-3 items-center shadow-sm border border-white/50 cursor-pointer hover:bg-white transition-colors">
                            <div className="bg-[#FFD13A] rounded-full px-3 py-0.5 text-xs font-bold text-zinc-900">
                                {t.hero.newFeature}
                            </div>
                            <span className="text-sm font-medium text-zinc-700">{t.hero.downloadLatestApp}</span>
                            <ArrowRight className="h-4 w-4 text-zinc-500" />
                        </div>
                    </div>

                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-black leading-[1.1] mb-5 "
                    >
                        {t.hero.headline1}<br />
                        <span
                            className="bg-gradient-to-r from-[#FFD13A] via-[#FF9C40] to-[#FFD13A] bg-clip-text text-transparent animate-gradient-text bg-[length:200%_auto]"
                            style={{ "--duration": "3s" } as any}
                        >
                            {t.hero.headline2}
                        </span><br />
                        {t.hero.headline3}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-zinc-600 leading-relaxed mb-6 max-w-md"
                    >
                        {t.hero.description}
                    </motion.p>

                    <div className="flex flex-wrap gap-4 mb-8">
                        <div className="relative w-[150px] h-[50px] cursor-pointer hover:opacity-90 transition-opacity">
                            <Image
                                src="/app-store.svg"
                                alt="Download on the App Store"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="relative w-[150px] h-[50px] cursor-pointer hover:opacity-90 transition-opacity">
                            <Image
                                src="/google-play.svg"
                                alt="Get it on Google Play"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                    <Ratings />
                </div>

                {/* Right Column - Image Box */}
                <div className="lg:col-span-5 relative h-[450px] lg:h-auto min-h-[450px] bg-zinc-900 rounded-[2.5rem] overflow-hidden flex items-end justify-center">
                    {/* Background Image/Gradient */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/vibrant-blue-orange-abstract-gradient-4k.webp"
                            alt="Ambient"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    {/* Main Phone Image */}
                    <motion.div
                        className="absolute -bottom-[55%]  z-10 h-[140%] w-full max-w-none"
                        style={{ translateY: isDesktop ? TranslateY : 0 }}
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src="/Iphone 14.webp"
                                alt="App Screen"
                                fill
                                className="object-contain drop-shadow-2xl object-bottom"
                            />

                            {/* Stool Analysis Popup - Left */}
                            <div className="absolute top-[-1%] left-0 md:left-[5%] z-20 animate-float">
                                <div className="bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl flex items-start gap-3 max-w-[220px]">
                                    <div className="w-10 h-10 rounded-full bg-[#FFD13A]/20 flex items-center justify-center text-xl shrink-0">
                                        💩
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-[#FFD13A]">{t.hero.stoolAnalysisTitle}</div>
                                        <div className="text-xs text-neutral-300 leading-relaxed">{t.hero.stoolAnalysisDesc}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Gait Analysis Popup - Right (changed from Vomit) */}
                            <div className="absolute top-[15%] right-0 md:-right-[-5%] z-20 animate-float" style={{ animationDelay: "2s" }}>
                                <div className="bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl flex items-start gap-3 max-w-[220px]">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-xl shrink-0">
                                        🐕
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-blue-400">{t.hero.gaitAnalysisTitle}</div>
                                        <div className="text-xs text-neutral-300 leading-relaxed">{t.hero.gaitAnalysisDesc}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Vomit Analysis Popup - Floating/Pop */}
                            <div className="absolute top-[45%] left-[5%] md:left-[5%] z-20 animate-float" style={{ animationDelay: "4s" }}>
                                <div className="bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl flex items-start gap-3 max-w-[200px]">
                                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-lg shrink-0">
                                        🤮
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-green-400">{t.hero.vomitAnalysisTitle}</div>
                                        <div className="text-xs text-neutral-300">{t.hero.vomitAnalysisDesc}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Tech Leader Slider (Marquee) */}
            <div className="w-full mt-10">
                <Marquee className="[--duration:20s]">
                    {partners.map((partner, i) => (
                        <div key={i} className="mx-8 flex items-center justify-center">
                            <Image
                                src={partner.logo}
                                alt={partner.name}
                                width={120}
                                height={60}
                                className={partner.className}
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    )
}
