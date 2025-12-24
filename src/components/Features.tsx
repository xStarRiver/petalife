"use client"

import { motion, useAnimationControls } from "framer-motion"
import { ShieldCheck, Activity, TestTube, Dna, FileSearch, Zap, AlertCircle, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

// --- Animated Visual Components ---

const ScanningRadar = () => {
    return (
        <div className="relative w-full h-full flex items-center justify-center cursor-crosshair group">
            {/* Radar Rings */}
            {[1, 2, 3].map((r) => (
                <div key={r} className="absolute rounded-full border border-[#FEAD18]/10 group-hover:border-[#FEAD18]/30 transition-colors duration-500" style={{ width: `${r * 30}%`, height: `${r * 30}%` }} />
            ))}
            {/* Scanner */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute w-full h-full opacity-50 group-hover:opacity-100 transition-opacity"
            >
                <div className="w-1/2 h-1/2 bg-gradient-to-tl from-[#FEAD18]/20 to-transparent top-0 left-0 absolute rounded-tl-full origin-bottom-right" />
            </motion.div>
            {/* Blip Points - Interactive */}
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-[#FEAD18] rounded-full shadow-[0_0_10px_#FEAD18] cursor-pointer"
                    custom={i}
                    variants={{
                        initial: { opacity: 0, scale: 0 },
                        animate: (i) => ({
                            opacity: [0, 1, 0.5],
                            scale: [0, 1.2, 0.8],
                            transition: { duration: 2, repeat: Infinity, delay: i * 0.8 }
                        }),
                        hover: {
                            scale: 2,
                            opacity: 1,
                            boxShadow: "0 0 20px #FEAD18",
                            transition: { duration: 0.3 }
                        }
                    }}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    style={{
                        top: `${30 + (i * 20)}%`,
                        left: `${30 + (i * 15)}%`
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        whileHover={{ opacity: 1, y: -20 }}
                        className="absolute -top-4 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap pointer-events-none"
                    >
                        Risk Detected
                    </motion.div>
                </motion.div>
            ))}
        </div>
    )
}

const VomitComposition = () => {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
            <div className="relative w-32 h-32 group cursor-pointer">
                {/* Conic Gradient Ring */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ background: `conic-gradient(#FEAD18 0% 60%, #fed7aa 60% 85%, #f4f4f5 85% 100%)` }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-2 bg-white rounded-full flex flex-col items-center justify-center shadow-inner z-10">
                    <motion.div
                        key="value"
                        initial={{ opacity: 0.5, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <span className="text-2xl font-bold text-zinc-900 block leading-none">60%</span>
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wide">Food</span>
                    </motion.div>
                </div>

                {/* Floating Labels - Pop on Hover */}
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.1, x: -5 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -right-12 top-0 bg-white/90 shadow-lg border border-zinc-100 backdrop-blur px-2 py-1 rounded-md text-[10px] font-medium text-zinc-600 z-20"
                >
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#fed7aa]" />
                        Bile 25%
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    className="absolute -left-12 bottom-4 bg-white/90 shadow-sm border border-zinc-100 backdrop-blur px-2 py-1 rounded-md text-[10px] font-medium text-zinc-600"
                >
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
                        Unknown 15%
                    </div>
                </motion.div>
            </div>

            <motion.div
                whileHover={{ scale: 1.02 }}
                className="mt-6 w-full bg-zinc-50 rounded-xl border border-zinc-100 p-3 flex items-center justify-between cursor-default"
            >
                <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#FEAD18]" />
                    <span className="text-xs font-semibold text-zinc-700">Moderate Risk</span>
                </div>
                <div className="flex gap-1">
                    <motion.span animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-2 rounded-full bg-[#FEAD18]" />
                    <span className="w-2 h-2 rounded-full bg-[#FEAD18]/40" />
                    <span className="w-2 h-2 rounded-full bg-zinc-200" />
                </div>
            </motion.div>
        </div>
    )
}

const InfiniteScrollList = () => {
    const controls = useAnimationControls()

    useEffect(() => {
        controls.start({
            y: [0, -100],
            transition: { duration: 10, repeat: Infinity, ease: "linear" }
        })
    }, [controls])

    return (
        <div
            className="relative h-40 overflow-hidden mask-linear-fade cursor-default"
            onMouseEnter={() => controls.stop()}
            onMouseLeave={() => controls.start({ y: [0, -100], transition: { duration: 10, repeat: Infinity, ease: "linear" } })}
        >
            <motion.div
                animate={controls}
                className="absolute w-full space-y-3"
            >
                {[1, 2, 3, 4, 1, 2, 3, 4].map((i, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02, backgroundColor: "#fff" }}
                        className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 border border-zinc-100 transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-md bg-[#FEAD18]/10 text-[#FEAD18]">
                                <Activity className="w-3 h-3" />
                            </div>
                            <span className="text-xs font-medium text-zinc-600">Sample #{2049 + idx}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] text-zinc-400">Processing</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </div>
    )
}

const StoolSmartReport = () => {
    const [activeType, setActiveType] = useState(3)

    return (
        <div className="relative w-full h-full flex items-center justify-center p-6">
            <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-xl border border-zinc-100 w-full max-w-xs overflow-hidden"
            >
                {/* Header */}
                <div className="bg-zinc-50 border-b border-zinc-100 px-4 py-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-900">AI Report #892</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">Completed</span>
                </div>

                {/* Body */}
                <div className="p-4 space-y-4">
                    {/* Bristol Scale Visual - Interactive */}
                    <div className="space-y-2 group">
                        <div className="flex justify-between text-xs text-zinc-500">
                            <span>Bristol Scale</span>
                            <span className="font-medium text-zinc-900 transition-all">Type {activeType}</span>
                        </div>
                        <div className="flex justify-between gap-1 h-8 items-end">
                            {[1, 2, 3, 4, 5, 6, 7].map(s => (
                                <motion.button
                                    key={s}
                                    onHoverStart={() => setActiveType(s)}
                                    animate={{
                                        height: s === activeType ? "100%" : "30%",
                                        backgroundColor: s === activeType ? "#FEAD18" : "#f4f4f5"
                                    }}
                                    className="w-full rounded-md transition-colors"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Microscope & Findings */}
                    <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full bg-zinc-100 overflow-hidden border border-zinc-200 shrink-0">
                            {/* Floating Bacteria Animation */}
                            {[1, 2, 3].map(i => (
                                <motion.div
                                    key={i}
                                    animate={{ x: [0, 10, -5, 0], y: [0, -5, 5, 0] }}
                                    transition={{ duration: 3 + i, repeat: Infinity }}
                                    className="absolute w-1.5 h-1.5 bg-zinc-300 rounded-full opacity-50"
                                    style={{ top: '40%', left: '40%' }}
                                />
                            ))}
                            <div className="absolute inset-0 rounded-full border-4 border-white/50" />
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-zinc-600">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                <span>Parasites: Negative</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-zinc-600">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                <span>Blood: Negative</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Floating Tag */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.1, rotate: -3 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-2 top-8 bg-[#FEAD18] text-white px-3 py-1 rounded-lg shadow-lg text-xs font-bold -rotate-6 cursor-help"
            >
                A+ Grade
            </motion.div>
        </div>
    )
}

export function Features() {

    return (
        <section className="relative z-10 max-w-7xl sm:px-6 lg:px-8 mr-auto ml-auto pt-24 pr-4 pb-20 pl-4 bg-white">
            <div className="flex flex-col items-center justify-center gap-4 mb-20 text-center">
                <div className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 text-sm font-medium text-zinc-600 mb-2">
                    主要功能
                </div>
                <h2 className="sm:text-5xl md:text-6xl text-4xl font-bold text-zinc-900 tracking-tighter">
                    探索我們功能的強大之處
                </h2>
                <p className="sm:text-lg max-w-[60ch] text-base text-zinc-500 mt-4 mx-auto">
                    DNA、排泄物與嘔吐物深度整合分析結合 GPU 加速的實時分析、場景檢測與 AI 編輯技術，為您的愛寵提供醫療級的精準健康數據。
                </p>
            </div>

            <div className="space-y-6">
                {/* Row 1: 2/3 - 1/3 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Large feature (2/3) - DNA Gut Analysis */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        animate={{ y: [0, -10, 0] }}
                        // @ts-ignore
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="group relative lg:col-span-2 ring-1 ring-zinc-200 md:p-10 overflow-hidden bg-white border-zinc-200 rounded-3xl pt-8 pr-6 pb-6 pl-6 shadow-sm flex flex-col md:flex-row gap-8 items-center hover:shadow-2xl hover:shadow-[#FEAD18]/10"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -left-10 -top-16 h-64 w-64 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                        />

                        <div className="relative z-10 flex-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                    <Dna className="h-5 w-5 text-[#FEAD18]" />
                                </div>
                                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900">DNA 腸道菌群分析</h3>
                            </div>
                            <p className="text-zinc-600 text-lg mb-8">
                                從源頭了解健康。透過先進的基因測序技術，我們深入分析愛寵的腸道菌群生態。
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-2 text-sm text-zinc-500">
                                    <Activity className="w-4 h-4 text-[#FEAD18]" />
                                    <span>代謝機能追蹤</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-zinc-500">
                                    <ShieldCheck className="w-4 h-4 text-[#FEAD18]" />
                                    <span>免疫系統分析</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual Playground */}
                        <div className="relative w-full md:w-64 h-64 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center justify-center overflow-hidden">
                            <ScanningRadar />
                            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-mono text-zinc-500 border border-zinc-200 shadow-sm">
                                SCANNING...
                            </div>
                        </div>
                    </motion.div>

                    {/* Small card (1/3) - Vomit Analysis */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        animate={{ y: [0, -8, 0] }}
                        // @ts-ignore
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="lg:col-span-1"
                    >
                        <div className="group relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#FEAD18]/10 bg-white border-zinc-200 border rounded-3xl shadow-sm h-full flex flex-col cursor-pointer">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -right-10 -top-10 h-40 w-40 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                            />
                            <div className="relative z-10 p-6 pb-0">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="h-10 w-10 shrink-0 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                        <Zap className="h-5 w-5 text-[#FEAD18]" />
                                    </div>
                                    <h3 className="text-xl font-semibold tracking-tight text-zinc-900">嘔吐物分析</h3>
                                </div>
                                <p className="text-sm text-zinc-500">快速識別潛在病因與風險等級。</p>
                            </div>

                            <div className="relative z-10 flex-1 min-h-[160px] flex items-center justify-center">
                                <VomitComposition />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Row 2: 1/3 - 2/3 (reversed) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Small card (1/3) - Urine Test */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        animate={{ y: [0, -6, 0] }}
                        // @ts-ignore
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        className="lg:col-span-1"
                    >
                        <article className="relative bg-white border-zinc-200 border rounded-3xl p-6 h-full shadow-sm flex flex-col overflow-hidden hover:shadow-2xl hover:shadow-[#FEAD18]/10 transition-shadow duration-500 group">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute -left-10 -bottom-10 h-40 w-40 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                            />
                            <div className="relative z-10 flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 shrink-0 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                        <TestTube className="h-5 w-5 text-[#FEAD18]" />
                                    </div>
                                    <h3 className="text-zinc-900 text-xl tracking-tight font-semibold">尿液測試</h3>
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FEAD18] bg-[#FEAD18]/10 px-2 py-1 rounded-full">Pro</span>
                            </div>
                            <p className="relative z-10 mt-2 text-sm text-zinc-500 mb-6">
                                醫療級試紙讀取技術，精準檢測 pH 值、葡萄糖與酮體數值。
                            </p>

                            <div className="relative z-10 flex-1 bg-zinc-50 rounded-xl border border-zinc-100 p-2">
                                <InfiniteScrollList />
                            </div>
                        </article>
                    </motion.div>

                    {/* Large feature (2/3) - Stool Analysis */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        animate={{ y: [0, -10, 0] }}
                        // @ts-ignore
                        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                        className="lg:col-span-2"
                    >
                        <aside className="group relative overflow-hidden rounded-3xl flex flex-col md:flex-row items-center bg-white border-zinc-200 border md:pr-0 h-full shadow-sm hover:shadow-2xl hover:shadow-[#FEAD18]/10 transition-shadow duration-500">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                                className="absolute -right-20 -top-20 h-64 w-64 bg-[#FEAD18]/5 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                            />
                            <div className="relative z-10 p-8 pb-0 md:pb-8 flex-1">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-10 w-10 shrink-0 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                        <Activity className="h-5 w-5 text-[#FEAD18]" />
                                    </div>
                                    <h4 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">
                                        糞便型態智能分析
                                    </h4>
                                </div>

                                <p className="md:text-base text-sm text-zinc-500 max-w-sm">
                                    運用深度學習算法，自動識別布里斯托大便分類法（Bristol Scale），檢測寄生蟲風險。
                                </p>
                            </div>

                            {/* Visualization for Stool Analysis */}
                            <div className="relative z-10 w-full md:w-80 h-64 bg-zinc-50 border-t md:border-t-0 md:border-l border-zinc-200 flex items-center justify-center">
                                <StoolSmartReport />
                            </div>
                        </aside>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
