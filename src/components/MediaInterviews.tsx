"use client"

import { motion } from "framer-motion"
import { ExternalLink, Calendar, Newspaper } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

interface MediaItem {
    title: string
    titleZh?: string
    date: string
    source: string
    url: string
}

const mediaData: MediaItem[] = [
    {
        title: "AI startups and investors remain enthusiastic during Silicon Valley Summit",
        date: "2026-01-26",
        source: "NBC Bay Area",
        url: "https://www.nbcbayarea.com/news/local/artificial-intelligence-silicon-valley-summit/3984719/"
    },
    {
        title: "Plug and Play Concludes Silicon Valley November Summit",
        date: "2025-11-20",
        source: "Plug and Play",
        url: "https://www.plugandplaytechcenter.com/press/sv-nov-2025-summit-concluded"
    },
    {
        title: "獅子山下·創科港「勁」－港產APP守護「毛孩子」的健康",
        date: "2025-09-12",
        source: "人民網",
        url: "http://gba.people.cn/n1/2025/0912/c42272-40562725.html"
    },
    {
        title: "Plug and Play Topeka selects new cohort of animal health startups for accelerator program",
        date: "2025-08-14",
        source: "Startup Weekly",
        url: "https://startup-weekly.com/Plug-and-Play-Topeka-selects-new-cohort-of-animal-health-startups-for-accelerator-program/"
    },
    {
        title: "Plug and Play Topeka Selects New Cohort of 13 Animal Health Startups for Accelerator Program",
        date: "2025-08-13",
        source: "PR Newswire",
        url: "https://www.prnewswire.com/news-releases/plug-and-play-topeka-selects-new-cohort-of-nine-animal-health-startups-for-accelerator-program-302528226.html"
    },
    {
        title: "智能未來｜初創研發人工智能平台　智能「便」識寵物健康",
        titleZh: "Smart Future | Startup develops AI platform to identify pet health",
        date: "2025-05-17",
        source: "i-Cable",
        url: "https://www.i-cable.com/%E6%96%B0%E8%81%9E%E8%B3%87%E8%A8%8A/348685/%E6%99%BA%E5%89%B5%E6%9C%AA%E4%BE%86-%E5%88%9D%E5%89%B5%E7%A0%94%E7%99%BC%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%B9%B3%E5%8F%B0-%E6%99%BA%E8%83%BD-%E4%BE%BF-%E8%AD%98"
    },
    {
        title: "用AI見微知著，從排泄物觀測寵物健康",
        titleZh: "Observing pet's health via stool by using AI",
        date: "2025-01-09",
        source: "TechApple",
        url: "https://techapple.com/archives/52614"
    },
    {
        title: "【智能黃金偵測】Bay Star是「便便採集員」？還是「糞便檢測專家」？",
        titleZh: "[Smart Gold Radar] Bay Star 'poop collector'? 'poop inspector'?",
        date: "2024-11-28",
        source: "YouTube / ViuTV",
        url: "https://www.youtube.com/watch?v=oeguzCeqjwU"
    },
    {
        title: "【CFTime新創專訪】Petalife：以AI重新定義寵物健康管理",
        titleZh: "CFTime Startup Interview: Petalife redefines pet health with AI",
        date: "2024-12-01",
        source: "CFTime",
        url: "https://cftime.io/petalife-interview/"
    },
    {
        title: "CIBS節目：毛孩療癒力：生命影響生命",
        titleZh: "CIBS Program: The Healing Power of Furry Kids",
        date: "2024-12-01",
        source: "RTHK",
        url: "https://www.rthk.hk/radio/pth/programme/p1841_the_healing_power_of_pet"
    },
    {
        title: "港產免費寵物AI",
        titleZh: "Hong Kong-made free AI platform for pets",
        date: "2024-10-25",
        source: "Instagram",
        url: "https://www.instagram.com/reels/DBjBy5QtxlA/"
    },
    {
        title: "港產AI｜姊弟檔研AI平台 測毛孩「便便」判斷腸胃健康",
        titleZh: "Hong Kong-made AI | Brother & sister develop AI to test pet stool",
        date: "2024-10-06",
        source: "HKET",
        url: "https://inews.hket.com/article/3837047/"
    },
    {
        title: "「中大創新」成立助初創企業發展",
        date: "2023-09-22",
        source: "Sing Tao Daily",
        url: "https://www.stheadline.com/daily-education/3274958/"
    },
    {
        title: "中大開公司扶助初創企快高長大",
        date: "2023-09-22",
        source: "文匯報",
        url: "https://www.wenweipo.com/a/202309/22/AP650ca2d1e4b0fdf8289fb882.html"
    },
    {
        title: "【經緯線】初創之犢",
        date: "2023-08-07",
        source: "TVB / YouTube",
        url: "https://www.youtube.com/watch?v=ha9zg7cy_hE"
    }
]

export function MediaInterviews() {
    const { language } = useLanguage()

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <Newspaper className="w-5 h-5 text-[#FEAD18]" />
                    <span className="text-sm font-semibold text-[#FEAD18] uppercase tracking-wider">
                        {language === 'en' ? 'Media Coverage' : '媒體報導'}
                    </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                    {language === 'en' ? 'Media Interviews' : '媒體訪問'}
                </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mediaData.map((item, index) => (
                    <motion.a
                        key={index}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="group block p-5 rounded-2xl border border-zinc-200 bg-white hover:border-[#FEAD18]/50 hover:shadow-lg transition-all"
                    >
                        <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{item.date}</span>
                            <span className="text-zinc-300">•</span>
                            <span className="font-medium text-zinc-600">{item.source}</span>
                        </div>
                        <h3 className="text-base font-semibold text-zinc-900 group-hover:text-[#FEAD18] transition-colors line-clamp-2 mb-2">
                            {item.title}
                        </h3>
                        {item.titleZh && language === 'en' && (
                            <p className="text-sm text-zinc-500 line-clamp-1">{item.titleZh}</p>
                        )}
                        <div className="flex items-center gap-1 mt-3 text-sm text-[#FEAD18] font-medium">
                            <span>{language === 'en' ? 'Read more' : '閱讀更多'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    )
}
