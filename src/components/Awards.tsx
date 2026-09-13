"use client"

import { motion } from "framer-motion"
import { ExternalLink, Trophy } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

interface AwardItem {
    nameEn: string
    nameZh: string
    year: string
    org: string
    url: string
}

const awardsData: AwardItem[] = [
    {
        nameEn: "Plug and Play Batch's Startup Award",
        nameZh: "Plug and Play 新創企業獎",
        year: "2025",
        org: "Plug and Play (U.S.)",
        url: "https://www.linkedin.com/posts/plugandplay-agtech-animalhealth_plugandplaytechcenter-animalhealth-innovation-activity-7399458306509066240-La9_"
    },
    {
        nameEn: "Hong Kong/Shanghai Co-op Open Data Challenge - Smart Living Award",
        nameZh: "滬港合作開放數據競賽2025 - 智慧生活大獎",
        year: "2025",
        org: "HK Shanghai Data",
        url: "https://www.hkshadata.org/"
    },
    {
        nameEn: "Asia Smart App Innovation Award - Certificate of Merits",
        nameZh: "亞洲智慧創新大獎 2025",
        year: "2025",
        org: "Best Asia Innovation",
        url: "https://contest2025.bestasiainnovation.hk/2025-winners-and-certificate-of-merits/"
    },
    {
        nameEn: "SC Win Now & Next Challenge - Top 10",
        nameZh: "SC Win Now & Next 挑戰賽 2025 - 十強",
        year: "2025",
        org: "Standard Chartered",
        url: "https://www.sc.com/hk/business/sc-win/sc-win-challenge-2025/"
    },
    {
        nameEn: "Win in Suzhou International Maker Competition - Top 5",
        nameZh: "2025年「贏在蘇州 創贏未來」國際創客大賽 - 五強",
        year: "2025",
        org: "Suzhou Innovation",
        url: "#"
    },
    {
        nameEn: "Microsoft AI Developer Startup Competition Beijing",
        nameZh: "2025年北京AI新創開發者大賽",
        year: "2025",
        org: "Microsoft",
        url: "https://chinaevent.microsoft.com/details/5906e8d2-37f5-4b52-937c-0c04ae7d6ec7"
    },
    {
        nameEn: "Tencent WeStart 'Fuel Up' Camp Member",
        nameZh: "騰訊「Fuel Up」創業加速計劃成員",
        year: "2025",
        org: "Tencent",
        url: "https://www.westarthk.com/fuelup2025"
    },
    {
        nameEn: "Hong Kong ICT Award - Bronze Award",
        nameZh: "香港資訊及通訊科技獎 - 銅獎",
        year: "2024",
        org: "HKICT Awards",
        url: "https://www.hkictawards.hk/tc/past-winners/?winnerYear=2024&category=3"
    },
    {
        nameEn: "HKTDC Startup Express - Audience's Pick Winner",
        nameZh: "香港貿發局「創業快線」觀眾最愛大獎",
        year: "2024",
        org: "HKTDC",
        url: "https://hkmb.hktdc.com/en/MmeRrNGn/article/strong-showing-by-healthtech,-greentech-start-ups"
    },
    {
        nameEn: "HKTDC Startup Express Winner",
        nameZh: "香港貿發局「創業快線」優勝企業",
        year: "2024",
        org: "HKTDC",
        url: "https://hkmb.hktdc.com/en/MmeRrNGn/article/strong-showing-by-healthtech,-greentech-start-ups"
    },
    {
        nameEn: "Game-Changing Startups Led by Women in APAC - Top 10",
        nameZh: "2024年亞太區十大女性領航革新企業",
        year: "2024",
        org: "Lift Women Group",
        url: "https://medium.com/@liftwomengroup/the-top-10-apac-game-changing-startups-led-by-women-announced-0ae194b48603"
    },
    {
        nameEn: "Hong Kong Winner at IPHATCH Asia",
        nameZh: "香港區冠軍 - IPHATCH Asia",
        year: "2023",
        org: "IPHATCH",
        url: "https://www.iphatchday.com/start-ups/petaife-limited"
    }
]

export function Awards() {
    const { language } = useLanguage()

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <Trophy className="w-5 h-5 text-[#FEAD18]" />
                    <span className="text-sm font-semibold text-[#FEAD18] uppercase tracking-wider">
                        {language === 'en' ? 'Recognition' : '榮譽與肯定'}
                    </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                    {language === 'en' ? 'Awards & Achievements' : '獎項與成就'}
                </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {awardsData.map((item, index) => (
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
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-[#FEAD18] bg-[#FEAD18]/10 px-2 py-1 rounded-full">
                                {item.year}
                            </span>
                            <span className="text-xs text-zinc-500">{item.org}</span>
                        </div>
                        <h3 className="text-base font-semibold text-zinc-900 group-hover:text-[#FEAD18] transition-colors mb-1">
                            {language === 'en' ? item.nameEn : item.nameZh}
                        </h3>
                        {language === 'en' && (
                            <p className="text-sm text-zinc-500 line-clamp-1">{item.nameZh}</p>
                        )}
                        <div className="flex items-center gap-1 mt-3 text-sm text-[#FEAD18] font-medium">
                            <span>{language === 'en' ? 'View' : '查看'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    )
}
