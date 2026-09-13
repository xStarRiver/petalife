"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { useLanguage } from "@/contexts/LanguageContext"
import { Newspaper, Trophy, ExternalLink, Calendar, Play, ArrowRight } from "lucide-react"
import Image from "next/image"

interface MediaItem {
    title: string
    titleZh?: string
    date: string
    source: string
    url: string
    featured?: boolean
    type?: "video" | "article"
    logo?: string
}

interface AwardItem {
    nameEn: string
    nameZh: string
    year: string
    org: string
    url: string
    featured?: boolean
}

const mediaData: MediaItem[] = [
    {
        title: "AI startups and investors remain enthusiastic during Silicon Valley Summit",
        date: "2025-01-26",
        source: "NBC Bay Area",
        url: "https://www.nbcbayarea.com/news/local/artificial-intelligence-silicon-valley-summit/3984719/",
        featured: true,
        type: "article"
    },
    {
        title: "Plug and Play Concludes Silicon Valley November Summit",
        date: "2025-11-20",
        source: "Plug and Play",
        url: "https://www.plugandplaytechcenter.com/press/sv-nov-2025-summit-concluded",
        featured: true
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
        url: "https://www.i-cable.com/%E6%96%B0%E8%81%9E%E8%B3%87%E8%A8%8A/348685/%E6%99%BA%E5%89%B5%E6%9C%AA%E4%BE%86-%E5%88%9D%E5%89%B5%E7%A0%94%E7%99%BC%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%B9%B3%E5%8F%B0-%E6%99%BA%E8%83%BD-%E4%BE%BF-%E8%AD%98",
        type: "video"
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
        source: "ViuTV",
        url: "https://www.youtube.com/watch?v=oeguzCeqjwU",
        type: "video"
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
        url: "https://www.instagram.com/reels/DBjBy5QtxlA/",
        type: "video"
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
        source: "TVB",
        url: "https://www.youtube.com/watch?v=ha9zg7cy_hE",
        type: "video"
    }
]

const awardsData: AwardItem[] = [
    {
        nameEn: "Plug and Play Batch's Startup Award",
        nameZh: "Plug and Play 新創企業獎",
        year: "2025",
        org: "Plug and Play (U.S.)",
        url: "https://www.linkedin.com/posts/plugandplay-agtech-animalhealth_plugandplaytechcenter-animalhealth-innovation-activity-7399458306509066240-La9_",
        featured: true
    },
    {
        nameEn: "Hong Kong/Shanghai Co-op Open Data Challenge - Smart Living Award",
        nameZh: "滬港合作開放數據競賽2025 - 智慧生活大獎",
        year: "2025",
        org: "HK Shanghai Data",
        url: "https://www.hkshadata.org/",
        featured: true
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
        url: "https://www.hkictawards.hk/tc/past-winners/?winnerYear=2024&category=3",
        featured: true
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

type FilterType = "all" | "media" | "awards"

export default function MediaPage() {
    const [filter, setFilter] = useState<FilterType>("all")
    const { language } = useLanguage()

    const filters: { key: FilterType; labelEn: string; labelZh: string; icon: React.ReactNode }[] = [
        { key: "all", labelEn: "All", labelZh: "全部", icon: null },
        { key: "media", labelEn: "Media Coverage", labelZh: "媒體報導", icon: <Newspaper className="w-4 h-4" /> },
        { key: "awards", labelEn: "Awards", labelZh: "獎項", icon: <Trophy className="w-4 h-4" /> },
    ]

    const featuredMedia = mediaData.filter(item => item.featured)
    const featuredAwards = awardsData.filter(item => item.featured)

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-[calc(var(--announcement-bar-h)+6rem)]">
                {/* Simple Header */}
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-4 tracking-tight">
                            {language === 'en' ? 'Media & Awards' : '媒體與獎項'}
                        </h1>
                        <p className="text-lg text-zinc-500 max-w-2xl">
                            {language === 'en'
                                ? 'See what the press is saying about Petalife and our achievements.'
                                : '了解媒體對 Petalife 的報導以及我們獲得的榮譽。'}
                        </p>
                    </motion.div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2 mt-8">
                        {filters.map((f) => (
                            <button
                                key={f.key}
                                onClick={() => setFilter(f.key)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${filter === f.key
                                    ? "bg-[#FEAD18] text-white shadow-md"
                                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                                    }`}
                            >
                                {f.icon}
                                <span>{language === "en" ? f.labelEn : f.labelZh}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
                    <AnimatePresence mode="wait">
                        {/* Media Coverage Section */}
                        {(filter === "all" || filter === "media") && (
                            <motion.section
                                key="media"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="mb-20"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-[#FEAD18]/10 flex items-center justify-center">
                                        <Newspaper className="w-5 h-5 text-[#FEAD18]" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-zinc-900">
                                            {language === 'en' ? 'Media Coverage' : '媒體報導'}
                                        </h2>
                                        <p className="text-sm text-zinc-500">
                                            {language === 'en' ? 'Featured in leading publications' : '獲各大媒體報導'}
                                        </p>
                                    </div>
                                </div>

                                {/* Featured Media - Large Cards */}
                                {filter === "all" && featuredMedia.length > 0 && (
                                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                                        {featuredMedia.map((item, index) => (
                                            <motion.a
                                                key={`featured-${index}`}
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                                className="group relative block p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 text-white overflow-hidden hover:shadow-2xl transition-all"
                                            >
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FEAD18]/20 rounded-full blur-2xl" />
                                                <div className="relative z-10">
                                                    <div className="flex items-center gap-2 text-xs text-zinc-400 mb-4">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        <span>{item.date}</span>
                                                        <span className="text-zinc-600">•</span>
                                                        <span className="font-medium text-[#FEAD18]">{item.source}</span>
                                                    </div>
                                                    <h3 className="text-xl font-bold mb-4 group-hover:text-[#FEAD18] transition-colors line-clamp-2">
                                                        {item.title}
                                                    </h3>
                                                    <div className="flex items-center gap-2 text-sm text-[#FEAD18] font-medium">
                                                        <span>{language === 'en' ? 'Read article' : '閱讀文章'}</span>
                                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </div>
                                            </motion.a>
                                        ))}
                                    </div>
                                )}

                                {/* All Media Grid */}
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {(filter === "all" ? mediaData.filter(m => !m.featured) : mediaData).map((item, index) => (
                                        <motion.a
                                            key={index}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: index * 0.03 }}
                                            className="group block p-6 rounded-2xl bg-white border border-zinc-200 hover:border-[#FEAD18]/50 hover:shadow-xl transition-all"
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-2 text-xs text-zinc-500">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    <span>{item.date}</span>
                                                </div>
                                                {item.type === "video" && (
                                                    <div className="flex items-center gap-1 text-xs text-red-500 bg-red-50 px-2 py-1 rounded-full">
                                                        <Play className="w-3 h-3" />
                                                        <span>Video</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="text-xs font-semibold text-[#FEAD18] mb-2">{item.source}</div>
                                            <h3 className="text-base font-semibold text-zinc-900 group-hover:text-[#FEAD18] transition-colors line-clamp-2 mb-3">
                                                {item.title}
                                            </h3>
                                            <div className="flex items-center gap-1 text-sm text-zinc-500 group-hover:text-[#FEAD18] font-medium">
                                                <span>{language === 'en' ? 'Read more' : '閱讀更多'}</span>
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </div>
                                        </motion.a>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        {/* Awards Section */}
                        {(filter === "all" || filter === "awards") && (
                            <motion.section
                                key="awards"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-[#FEAD18]/10 flex items-center justify-center">
                                        <Trophy className="w-5 h-5 text-[#FEAD18]" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-zinc-900">
                                            {language === 'en' ? 'Awards & Recognition' : '獎項與榮譽'}
                                        </h2>
                                        <p className="text-sm text-zinc-500">
                                            {language === 'en' ? 'Industry recognition for our innovation' : '業界對我們創新的肯定'}
                                        </p>
                                    </div>
                                </div>

                                {/* Featured Awards */}
                                {filter === "all" && featuredAwards.length > 0 && (
                                    <div className="grid md:grid-cols-3 gap-4 mb-8">
                                        {featuredAwards.map((item, index) => (
                                            <motion.a
                                                key={`featured-award-${index}`}
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                                className="group relative block p-6 rounded-2xl bg-gradient-to-br from-[#FEAD18] to-amber-500 text-white overflow-hidden hover:shadow-2xl transition-all"
                                            >
                                                <div className="absolute top-0 right-0 opacity-20">
                                                    <Trophy className="w-24 h-24 -mt-4 -mr-4" />
                                                </div>
                                                <div className="relative z-10">
                                                    <div className="text-xs font-bold bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full inline-block mb-3">
                                                        {item.year}
                                                    </div>
                                                    <h3 className="text-lg font-bold mb-2 line-clamp-2">
                                                        {language === 'en' ? item.nameEn : item.nameZh}
                                                    </h3>
                                                    <p className="text-sm text-white/80">{item.org}</p>
                                                </div>
                                            </motion.a>
                                        ))}
                                    </div>
                                )}

                                {/* All Awards Grid */}
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {(filter === "all" ? awardsData.filter(a => !a.featured) : awardsData).map((item, index) => (
                                        <motion.a
                                            key={index}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: index * 0.03 }}
                                            className="group block p-6 rounded-2xl bg-white border border-zinc-200 hover:border-[#FEAD18]/50 hover:shadow-xl transition-all"
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-xs font-bold text-[#FEAD18] bg-[#FEAD18]/10 px-3 py-1.5 rounded-full">
                                                    {item.year}
                                                </span>
                                                <Trophy className="w-5 h-5 text-zinc-300 group-hover:text-[#FEAD18] transition-colors" />
                                            </div>
                                            <h3 className="text-base font-semibold text-zinc-900 group-hover:text-[#FEAD18] transition-colors mb-2 line-clamp-2">
                                                {language === 'en' ? item.nameEn : item.nameZh}
                                            </h3>
                                            <p className="text-sm text-zinc-500 mb-3">{item.org}</p>
                                            <div className="flex items-center gap-1 text-sm text-zinc-500 group-hover:text-[#FEAD18] font-medium">
                                                <span>{language === 'en' ? 'View' : '查看'}</span>
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </div>
                                        </motion.a>
                                    ))}
                                </div>
                            </motion.section>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            <Footer />
        </div>
    )
}
