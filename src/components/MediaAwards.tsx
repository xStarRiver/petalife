"use client"

import { Marquee } from "@/components/magicui/marquee"
import { Award } from "lucide-react"

const awards = [
    { name: "創新獎 2025", org: "Tech Crunch" },
    { name: "最佳寵物應用", org: "Pet Expo" },
    { name: "AI 卓越獎", org: "Future Tech" },
    { name: "年度新創", org: "Venture Beat" },
    { name: "編輯精選", org: "App Store" },
    { name: "健康科技金獎", org: "Med Weekly" },
]

const media = [
    { title: "革命性的寵物護理", outlet: "Forbes" },
    { title: "獸醫科技的未來", outlet: "Wired" },
    { title: "口袋裡的 AI", outlet: "TechRadar" },
    { title: "必備應用程式", outlet: "BuzzFeed" },
]

export function MediaAwards() {
    return (
        <section id="media" className="py-24 bg-zinc-50 border-y border-zinc-200 overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                    業界信賴與肯定
                </h2>
            </div>

            <div className="relative flex flex-col items-center justify-center overflow-hidden">
                <Marquee pauseOnHover className="[--duration:30s]">
                    {awards.map((award, i) => (
                        <div key={i} className="mx-4 flex items-center gap-3 bg-white px-6 py-4 rounded-full border border-zinc-200 shadow-sm hover:shadow-md transition-shadow cursor-default">
                            <Award className="h-5 w-5 text-yellow-500" />
                            <div>
                                <p className="font-semibold text-zinc-900 text-sm">{award.name}</p>
                                <p className="text-xs text-zinc-500">{award.org}</p>
                            </div>
                        </div>
                    ))}
                </Marquee>

                <Marquee reverse pauseOnHover className="[--duration:35s] mt-8">
                    {media.map((item, i) => (
                        <div key={i} className="mx-4 bg-white px-8 py-4 rounded-full border border-zinc-200 shadow-sm hover:shadow-md transition-shadow cursor-default">
                            <p className="font-bold text-zinc-900">{item.outlet}</p>
                            <p className="text-xs text-zinc-500">{item.title}</p>
                        </div>
                    ))}
                </Marquee>

                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-zinc-50"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-zinc-50"></div>
            </div>
        </section>
    )
}
