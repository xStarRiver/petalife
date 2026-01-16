"use client"

import { Quote, CheckCircle2, Trophy } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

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

    const media = [
        { title: t.mediaAwards.media.revolutionaryPetCare, outlet: "Forbes", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&h=120&fit=crop" },
        { title: t.mediaAwards.media.futureVetTech, outlet: "Wired", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=120&h=120&fit=crop" },
        { title: t.mediaAwards.media.aiInPocket, outlet: "TechRadar", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&h=120&fit=crop" },
        { title: t.mediaAwards.media.mustHaveApp, outlet: "BuzzFeed", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=120&h=120&fit=crop" },
        { title: "Best AI Application 2025", outlet: "Yahoo Finance", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=120&h=120&fit=crop" },
    ]

    // Duplicate arrays for seamless infinity scroll
    const topRow = [...awards, ...awards]
    const bottomRow = [...media, ...media]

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

                {/* Bottom Row - Media */}
                <div className="relative py-6 sm:py-8">
                    <div className="flex gap-4 sm:gap-5 will-change-transform animate-[marquee-rtl_45s_linear_infinite]">
                        {bottomRow.map((item, i) => (
                            <article key={i} className="shrink-0 w-[280px] sm:w-[360px] md:w-[420px] rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3">
                                    <div className="size-9 rounded-full bg-[#FEAD18]/10 flex items-center justify-center text-[#FEAD18]">
                                        <Quote className="w-4 h-4 fill-current" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm font-bold text-zinc-900">{item.outlet}</span>
                                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                                        </div>
                                        <p className="text-xs text-zinc-400">Media Coverage</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm sm:text-base text-zinc-600 italic">
                                    "{item.title}"
                                </p>
                            </article>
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
