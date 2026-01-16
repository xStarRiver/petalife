"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"
import { Camera, Sparkles, Share2 } from "lucide-react"

export function HowItWorks() {
    const { language } = useLanguage()
    const t = useTranslation(language)
    const [activeStep, setActiveStep] = useState(0)

    const steps = t.howItWorks.steps
    const stepIcons = [Camera, Sparkles, Share2]

    // Placeholder images - replace with actual screenshots
    const stepImages = [
        "/assets/step1.png",
        "/assets/step2.png",
        "/assets/step3.png"
    ]

    const handleStepClick = (index: number) => {
        setActiveStep(index)
    }

    return (
        <section
            className="relative z-10 max-w-7xl sm:px-6 lg:px-8 mr-auto ml-auto pt-24 pr-4 pb-20 pl-4 bg-white"
        >
            {/* Header - matching Features style */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center justify-center gap-4 mb-16 text-center relative z-10"
            >
                <div className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 text-sm font-medium text-zinc-600 mb-2">
                    {t.howItWorks.badge}
                </div>
                <h2 className="sm:text-5xl md:text-6xl text-4xl font-bold text-zinc-900 tracking-tighter">
                    {t.howItWorks.title}
                </h2>
                <p className="sm:text-lg max-w-[60ch] text-base text-zinc-500 mt-4 mx-auto">
                    {t.howItWorks.description}
                </p>
            </motion.div>

            {/* Content Grid - Adjusted proportions: 5/12 left, 7/12 right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center relative z-10">

                {/* Left: Timeline Steps (5/12) */}
                <div className="lg:col-span-5">
                    <div className="relative py-4">
                        {/* Step Cards with integrated timeline */}
                        {steps.map((step, index) => {
                            const Icon = stepIcons[index]
                            const isActive = activeStep === index
                            const isPast = index < activeStep
                            const isLast = index === steps.length - 1

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    onClick={() => handleStepClick(index)}
                                    className="relative cursor-pointer group"
                                >
                                    <div className="flex items-stretch">
                                        {/* Timeline Column */}
                                        <div className="flex flex-col items-center shrink-0 mr-5">
                                            {/* Step Icon */}
                                            <div className="relative">
                                                <motion.div
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className={`
                                                        w-12 h-12 rounded-2xl flex items-center justify-center
                                                        transition-all duration-400 relative overflow-hidden
                                                        ${isActive
                                                            ? "bg-gradient-to-br from-[#FEAD18] to-[#F59E0B] text-white shadow-lg shadow-[#FEAD18]/25"
                                                            : isPast
                                                                ? "bg-[#FEAD18] text-white"
                                                                : "bg-zinc-100 text-zinc-400 group-hover:bg-zinc-200 group-hover:text-zinc-500"
                                                        }
                                                    `}
                                                >
                                                    {/* Shimmer effect for active */}
                                                    {isActive && (
                                                        <motion.div
                                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
                                                            animate={{ x: ["-100%", "200%"] }}
                                                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                                        />
                                                    )}
                                                    <Icon className="w-5 h-5 relative z-10" strokeWidth={2} />
                                                </motion.div>

                                                {/* Pulse ring for active */}
                                                {isActive && (
                                                    <motion.div
                                                        className="absolute inset-0 rounded-2xl border-2 border-[#FEAD18]"
                                                        animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
                                                        transition={{ duration: 1.5, repeat: Infinity }}
                                                    />
                                                )}
                                            </div>

                                            {/* Connecting Line */}
                                            {!isLast && (
                                                <div className="relative w-[2px] flex-1 min-h-[32px] mt-3 mb-3">
                                                    {/* Background line */}
                                                    <div className="absolute inset-0 bg-zinc-200 rounded-full" />

                                                    {/* Active/Past line overlay */}
                                                    <motion.div
                                                        className="absolute top-0 left-0 w-full rounded-full bg-[#FEAD18]"
                                                        initial={{ height: "0%" }}
                                                        animate={{
                                                            height: isPast || isActive ? "100%" : "0%"
                                                        }}
                                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                                    />

                                                    {/* Flowing particle */}
                                                    {(isPast || isActive) && (
                                                        <motion.div
                                                            className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FEAD18] shadow-sm shadow-[#FEAD18]/50"
                                                            animate={{
                                                                top: ["0%", "100%"],
                                                                opacity: [0, 1, 1, 0]
                                                            }}
                                                            transition={{
                                                                duration: 1.5,
                                                                repeat: Infinity,
                                                                ease: "linear",
                                                                delay: index * 0.2
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {/* Card Content */}
                                        <div className={`
                                            flex-1 p-5 rounded-2xl transition-all duration-400 mb-4
                                            ${isActive
                                                ? "bg-white shadow-lg shadow-zinc-900/5 ring-1 ring-[#FEAD18]/20"
                                                : "bg-zinc-50/50 hover:bg-white hover:shadow-md"
                                            }
                                        `}>
                                            {/* Step label */}
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className={`
                                                    text-[11px] font-bold uppercase tracking-wider
                                                    ${isActive ? "text-[#FEAD18]" : "text-zinc-400"}
                                                `}>
                                                    {language === 'en' ? `Step ${index + 1}` : `步驟 ${index + 1}`}
                                                </span>
                                                {isActive && (
                                                    <motion.span
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEAD18]/10 text-[#FEAD18] text-[9px] font-semibold"
                                                    >
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FEAD18] animate-pulse" />
                                                        {language === 'en' ? 'Active' : '進行中'}
                                                    </motion.span>
                                                )}
                                            </div>

                                            <h3 className={`
                                                font-semibold text-[17px] leading-snug mb-2 transition-colors duration-300
                                                ${isActive ? "text-zinc-900" : "text-zinc-700"}
                                            `}>
                                                {step.title}
                                            </h3>

                                            {/* Description - always show but style differently */}
                                            <AnimatePresence mode="wait">
                                                {isActive && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="text-sm text-zinc-500 leading-relaxed">
                                                            {step.description}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* Right: Phone Mockup (7/12) */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="lg:col-span-7 relative flex items-center justify-center"
                >
                    {/* Phone Mockup - no outer background */}
                    <div className="relative">
                        {/* Phone Frame */}
                        <motion.div
                            whileHover={{
                                rotateY: 3,
                                rotateX: -3,
                                scale: 1.01
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="relative"
                            style={{ perspective: "1000px" }}
                        >
                            <div className="relative w-[280px] sm:w-[300px] h-[560px] sm:h-[600px] bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-[2.5rem] p-2 shadow-2xl">
                                {/* Phone frame notch */}
                                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-20 h-1 bg-zinc-700 rounded-b-lg" />

                                {/* Screen */}
                                <div className="w-full h-full bg-black rounded-[2rem] overflow-hidden relative">
                                    {/* Dynamic Island */}
                                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-20">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-zinc-800" />
                                    </div>

                                    {/* Screen Content - Grey background for image placeholder */}
                                    <div className="w-full h-full bg-zinc-100 overflow-hidden">
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={activeStep}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -20 }}
                                                transition={{ duration: 0.3, ease: "easeOut" }}
                                                className="w-full h-full relative"
                                            >
                                                {/* Image - will cover the grey background when uploaded */}
                                                <img
                                                    src={stepImages[activeStep]}
                                                    alt={`Step ${activeStep + 1}`}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).style.display = 'none'
                                                    }}
                                                />

                                                {/* Fallback - shows when no image */}
                                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${activeStep === 0 ? "bg-blue-100 text-blue-500" :
                                                        activeStep === 1 ? "bg-[#FEAD18]/10 text-[#FEAD18]" :
                                                            "bg-green-100 text-green-500"
                                                        }`}>
                                                        {(() => {
                                                            const Icon = stepIcons[activeStep]
                                                            return <Icon className="w-8 h-8" />
                                                        })()}
                                                    </div>
                                                    <p className="text-zinc-600 font-semibold text-center text-sm mb-1">
                                                        {steps[activeStep].title}
                                                    </p>
                                                    <p className="text-zinc-400 text-xs text-center">
                                                        {language === 'en' ? 'Upload image:' : '上傳圖片：'}
                                                    </p>
                                                    <code className="text-zinc-400 text-[10px] mt-2 bg-white/80 px-3 py-1 rounded-lg font-mono">
                                                        /assets/step{activeStep + 1}.png
                                                    </code>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                </div>

                                {/* Side buttons */}
                                <div className="absolute right-[-2px] top-28 w-[3px] h-8 bg-zinc-700 rounded-l" />
                                <div className="absolute right-[-2px] top-40 w-[3px] h-12 bg-zinc-700 rounded-l" />
                                <div className="absolute left-[-2px] top-32 w-[3px] h-16 bg-zinc-700 rounded-r" />
                            </div>

                            {/* Phone shadow */}
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 bg-black/15 rounded-full blur-xl" />
                        </motion.div>

                        {/* Step indicator dots below phone */}
                        <div className="flex justify-center gap-3 mt-8">
                            {[0, 1, 2].map((i) => (
                                <button
                                    key={i}
                                    onClick={() => handleStepClick(i)}
                                    className="group/dot relative"
                                >
                                    <div
                                        className={`h-2 rounded-full transition-all duration-300 ${activeStep === i
                                            ? "bg-gradient-to-r from-[#FEAD18] to-[#F59E0B] w-8"
                                            : "bg-zinc-300 hover:bg-zinc-400 w-2"
                                            }`}
                                    />
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover/dot:opacity-100 transition-opacity pointer-events-none">
                                        <div className="bg-zinc-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                                            {steps[i].title}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

