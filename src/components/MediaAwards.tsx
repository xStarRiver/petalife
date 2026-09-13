"use client"

import { Quote, CheckCircle2, Trophy } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"
import Image from "next/image"

export function MediaAwards() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    const awards = [
        { name: t.mediaAwards.awards.innovation2025, org: "Tech Crunch", type: "Gold", img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=120&h=120&fit=crop" },
        { name: t.mediaAwards.awards.bestPetApp, org: "Pet Expo", type: "Winner", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&h=120&fit=crop" },
        { name: t.mediaAwards.awards.aiExcellence, org: "Future Tech", type: "Gold", img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=120&h=120&fit=crop" },
        { name: t.mediaAwards.awards.startupOfYear, org: "Venture Beat", type: "Winner", img: "https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=120&q=80&fit=crop" },
        { name: t.mediaAwards.awards.editorsChoice, org: "App Store", type: "Choice", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&h=120&fit=crop" },
    ]

    // Company logos for the bottom row
    const companyLogos = [
        { name: "Microsoft", src: "/Microsoft_logo_(2012).svg.png", height: 32 },
        { name: "Standard Chartered", src: "/Standard_Chartered_(2021).svg.png", height: 36 },
        { name: "HKTDC", src: "/hktdc.png", height: 32 },
        { name: "RTHK", src: "/rthk.svg", height: 36 },
        { name: "ViuTV", src: "/ViuTV_logo.svg.png", height: 32 },
        { name: "HKET", src: "/hket-logo.webp", height: 36 },
        { name: "Sing Tao Daily", src: "/Sing_Tao_Daily_logo.svg.png", height: 32 },
        { name: "Unwire", src: "/unwire_logo.png", height: 28 },
        { name: "HKSTP", src: "/assets/HKSTP.png", height: 40 },
        { name: "Airwallex", src: "/assets/Airwallex.png", height: 32 },
    ]

    // Duplicate arrays for seamless infinity scroll
    const topRow = [...awards, ...awards]
    const logoRow = [...companyLogos, ...companyLogos]

    return (
        <section id="media" className="max-w-7xl sm:px-6 lg:px-8 sm:py-10 md:py-12 mr-auto ml-auto pt-8 pr-4 pb-8 pl-4 bg-white">
            <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                    <p className="text-xs sm:text-sm text-[#FEAD18] font-bold uppercase tracking-wider">{t.ratings.trustedBy}</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl tracking-tight font-semibold text-zinc-900">{t.mediaAwards.title}</h2>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-zinc-400 bg-zinc-50 px-3 py-1.5 rounded-full border border-zinc-100">
                    <Trophy className="w-4 h-4 text-[#FEAD18]" />
                    <span className="text-sm font-medium text-zinc-600">{language === 'en' ? 'Award Winning Platform' : '獲獎無數的平台'}</span>
                </div>
            </div>

            <div className="relative mt-6 sm:mt-8 overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-100 bg-white">
                <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-white to-transparent z-10"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-white to-transparent z-10"></div>

                {/* Top Row - Awards */}
                <div className="relative py-6 sm:py-8">
                    <div className="flex gap-4 sm:gap-5 will-change-transform animate-[marquee-ltr_45s_linear_infinite]">
                        {topRow.map((item, i) => (
                            <article key={i} className="shrink-0 w-[280px] sm:w-[360px] md:w-[420px] rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 p-5 hover:border-[#FEAD18]/30 hover:bg-[#FEAD18]/5 transition-colors">
                                <div className="flex items-center gap-3">
                                    <img src={item.img} alt={item.name} className="size-9 object-cover rounded-full ring-2 ring-white shadow-sm" />
                                    <div>
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm font-bold text-zinc-900">{item.org}</span>
                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FEAD18]" />
                                        </div>
                                        <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide">{item.type}</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm sm:text-base text-zinc-600 font-medium">
                                    "{item.name}"
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="border-t border-zinc-100 mx-8"></div>

                {/* Bottom Row - Company Logos */}
                <div className="relative py-6 sm:py-8">
                    <div className="flex gap-12 sm:gap-16 items-center will-change-transform animate-[marquee-rtl_40s_linear_infinite]">
                        {logoRow.map((logo, i) => (
                            <div
                                key={i}
                                className="shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 flex items-center justify-center px-4"
                            >
                                <Image
                                    src={logo.src}
                                    alt={logo.name}
                                    width={120}
                                    height={logo.height}
                                    className="h-auto object-contain"
                                    style={{ height: logo.height, width: 'auto' }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee-rtl {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes marquee-ltr {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
        </section>
    )
}
