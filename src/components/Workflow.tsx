"use client"

import { motion } from "framer-motion"
import { Database, ShieldCheck, Brain, Globe, Stethoscope, Cpu, Activity, FileSearch, Zap } from "lucide-react"

export function Workflow() {
    return (
        <section id="workflow" className="relative py-24 bg-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col items-center justify-center gap-4 mb-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 text-sm font-medium text-zinc-600 mb-2"
                    >
                        技術流程
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="sm:text-5xl md:text-6xl text-4xl font-bold text-zinc-900 tracking-tighter"
                    >
                        以研究與真實洞察為動力
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="sm:text-lg max-w-[60ch] text-base text-zinc-500 mt-4 mx-auto space-y-4"
                    >
                        <p>
                            在Petalife，科學誠信是我們一切工作的核心。 我們致力於提供僅 <strong className="text-zinc-900 font-semibold">基於證據</strong>、<strong className="text-zinc-900 font-semibold">可靠</strong> 且 <strong className="text-zinc-900 font-semibold">實用</strong> 的解決方案，以提升全球寵物獸醫護理的標準。
                        </p>
                        <p>
                            Petalife的人工智慧技術得益於與獸醫團體、學術機構和現實寵物護理提供者的廣泛合作，並以 <strong className="text-zinc-900 font-semibold">超過10,000個標記的健康數據點</strong>（涵蓋糞便、尿液、嘔吐物和運動模式）為支持。 這確保了我們提供的每一項健康洞察都基於真實的臨床理解和實際的現場驗證。
                        </p>
                    </motion.div>
                </div>

                {/* Visual Representation */}
                <div className="relative mx-auto mt-8 max-w-4xl">
                    <div className="relative aspect-[16/9] w-full">
                        {/* Connecting Lines SVG */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 450" fill="none" preserveAspectRatio="xMidYMid meet">
                            <defs>
                                <linearGradient id="line-gradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#FEAD18" stopOpacity="0" />
                                    <stop offset="20%" stopColor="#FEAD18" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="#FEAD18" stopOpacity="0.8" />
                                </linearGradient>
                            </defs>

                            {/* Paths from Top Points to Center */}
                            {/* We use 6 points distributed across the top */}
                            {[100, 220, 340, 460, 580, 700].map((x, i) => (
                                <g key={i}>
                                    {/* The curved line */}
                                    <path
                                        d={`M ${x} 60 C ${x} 200, 400 200, 400 320`}
                                        stroke="url(#line-gradient)"
                                        strokeWidth="2"
                                        fill="none"
                                        className="opacity-50"
                                    />
                                    {/* Animated moving dot */}
                                    <circle r="4" fill="#FEAD18">
                                        <animateMotion
                                            dur={`${3 + i * 0.5}s`}
                                            repeatCount="indefinite"
                                            path={`M ${x} 60 C ${x} 200, 400 200, 400 320`}
                                        >
                                            <mpath />
                                        </animateMotion>
                                        <animate attributeName="opacity" values="0;1;0" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
                                    </circle>

                                    {/* Top Anchor Dot */}
                                    <circle cx={x} cy="60" r="4" fill="#FEAD18" fillOpacity="0.2" />
                                </g>
                            ))}
                        </svg>

                        {/* Top Icons Layer - Absolutely positioned to match SVG x coordinates (approximate % base) */}
                        <div className="absolute top-0 inset-x-0 flex justify-between px-[5%] sm:px-[8%]">
                            <motion.div initial={{ y: -10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-[#FEAD18]">
                                    <Globe className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>
                            </motion.div>
                            <motion.div initial={{ y: -10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-[#FEAD18]">
                                    <Database className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>
                            </motion.div>
                            <motion.div initial={{ y: -10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-[#FEAD18]">
                                    <Stethoscope className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>
                            </motion.div>
                            <motion.div initial={{ y: -10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-[#FEAD18]">
                                    <FileSearch className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>
                            </motion.div>
                            <motion.div initial={{ y: -10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-[#FEAD18]">
                                    <Brain className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>
                            </motion.div>
                            <motion.div initial={{ y: -10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col items-center gap-2">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-[#FEAD18]">
                                    <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>
                            </motion.div>
                        </div>

                        {/* Center Hub */}
                        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 flex flex-col items-center">
                            <div className="relative">
                                {/* Pulse Effect */}
                                <div className="absolute inset-0 bg-[#FEAD18] rounded-3xl blur-xl opacity-30 animate-pulse" />

                                {/* Core Icon */}
                                <div className="relative h-20 w-20 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 flex items-center justify-center z-10">
                                    <Brain className="h-10 w-10 text-[#FEAD18]" />
                                </div>

                                {/* Orbiting Particles (CSS animation) */}
                                <div className="absolute inset-[-10px] rounded-full border border-[#FEAD18]/20 animate-[spin_10s_linear_infinite]" />
                                <div className="absolute inset-[-20px] rounded-full border border-[#FEAD18]/10 animate-[spin_15s_linear_infinite_reverse]" />
                            </div>

                            <div className="mt-4 px-4 py-1.5 rounded-full bg-white border border-zinc-100 shadow-sm text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                                Petalife Intelligence Engine
                            </div>
                        </div>
                    </div>
                </div>

                {/* Steps / Bottom Features */}
                <div className="mt-8 sm:mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative"
                    >
                        {/* Connecting Line for Desktop */}
                        <div className="hidden md:block absolute top-[28px] left-[16%] right-[16%] h-[2px] border-t-2 border-dashed border-[#FEAD18]/30" />

                        {/* Step 1 */}
                        <div className="relative flex flex-col items-center text-center gap-4 group">
                            <div className="relative z-10 bg-white p-2">
                                <div className="h-14 w-14 rounded-2xl bg-[#FEAD18]/10 text-[#FEAD18] flex items-center justify-center ring-1 ring-[#FEAD18]/20 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                    <Globe className="h-6 w-6" />
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900">Step 1: 數據收集</h3>
                            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                                我們與香港、澳洲和大灣區的獸醫及試點機構合作，收集多樣化的健康數據和真實臨床案例。
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="relative flex flex-col items-center text-center gap-4 group">
                            <div className="relative z-10 bg-white p-2">
                                <div className="h-14 w-14 rounded-2xl bg-[#FEAD18]/10 text-[#FEAD18] flex items-center justify-center ring-1 ring-[#FEAD18]/20 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                    <ShieldCheck className="h-6 w-6" />
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900">Step 2: 醫療驗證</h3>
                            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                                所有記錄均由持牌獸醫標註和驗證，以確保醫療準確性。
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="relative flex flex-col items-center text-center gap-4 group">
                            <div className="relative z-10 bg-white p-2">
                                <div className="h-14 w-14 rounded-2xl bg-[#FEAD18]/10 text-[#FEAD18] flex items-center justify-center ring-1 ring-[#FEAD18]/20 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                    <Cpu className="h-6 w-6" />
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900">Step 3: AI 訓練</h3>
                            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                                每一張新圖片都會進一步訓練我們的人工智慧——讓Petalife變得更加聰明和可靠。
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
