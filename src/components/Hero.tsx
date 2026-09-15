"use client"

import type { CSSProperties } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Ratings } from "@/components/Ratings"
import { HeroSignalCard } from "@/components/HeroSignalCard"
import { Marquee } from "@/components/magicui/marquee"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

const partners = [
    { name: "Microsoft", logo: "/Microsoft_logo_(2012).svg.png", className: "h-8 w-auto" },
    { name: "Standard Chartered", logo: "/Standard_Chartered_(2021).svg.png", className: "h-10 w-auto" },
    { name: "HKTDC", logo: "/hktdc.png", className: "h-8 w-auto" },
    { name: "HKSTP", logo: "/assets/HKSTP.png", className: "h-12 w-auto" },
    { name: "ICT Award", logo: "/assets/ICT_award.png", className: "h-12 w-auto scale-110" },
    { name: "RTHK", logo: "/rthk.png", className: "h-10 w-auto" },
    { name: "ViuTV", logo: "/ViuTV_logo.svg.png", className: "h-8 w-auto" },
    { name: "HKET", logo: "/hket-logo.webp", className: "h-10 w-auto" },
    { name: "Sing Tao Daily", logo: "/Sing_Tao_Daily_logo.svg.png", className: "h-8 w-auto" },
    { name: "Unwire", logo: "/unwire_logo.png", className: "h-7 w-auto" },
    { name: "SUE", logo: "/assets/SUElogo-png.webp", className: "h-10 w-auto" },
    { name: "Airwallex", logo: "/assets/Airwallex.png", className: "h-8 w-auto" },
]

export function Hero() {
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
                            style={{ "--duration": "3s" } as CSSProperties}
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
                                width={150}
                                height={50}
                                className="h-[50px] w-auto"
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
                                width={150}
                                height={50}
                                className="h-[50px] w-auto"
                            />
                        </a>
                    </div>

                    <Ratings />
                </div>

                {/* Right Column - Pixel Lens + Petalife app mockup */}
                <div className="lg:col-span-5 relative w-full aspect-[1830/2290] rounded-[2.5rem] overflow-hidden">
                    <Image
                        src="/assets/hero-pixel-lens-v2.webp"
                        alt="Petalife Pixel Lens device beside the Petalife app, showing a stool analysis event with key moments and an AI health report"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                    />

                    {/* Live cards floated over the artwork. Coordinates are pixels of the
                        1830x2290 artwork, so they stay aligned with it at every size. */}
                    <HeroSignalCard
                        tone="amber"
                        title={t.hero.stoolAnalysisTitle}
                        description={t.hero.stoolAnalysisDesc}
                        x={79.7}
                        y={273}
                        width={630.7}
                        height={280.6}
                        duration={7.5}
                        delay={0}
                        amplitude={12}
                        tilt={0.45}
                    />
                    <HeroSignalCard
                        tone="violet"
                        title={t.hero.vomitAnalysisTitle}
                        description={t.hero.vomitAnalysisDesc}
                        x={1274.6}
                        y={856}
                        width={527.5}
                        height={238.3}
                        duration={6.2}
                        delay={-2.6}
                        amplitude={12}
                        tilt={-0.5}
                    />
                </div>
            </div>

            {/* Tech Leader Slider (Marquee) */}
            <div className="w-full mt-10">
                <Marquee className="[--duration:25s]">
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
