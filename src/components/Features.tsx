"use client"

import { motion, useAnimationControls, AnimatePresence } from "framer-motion"
import { ShieldCheck, Activity, Dna, Zap, AlertCircle, CheckCircle2, Footprints } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

// --- Animated Visual Components ---

// Hexagonal Radar Chart for DNA Gut Microbiome Analysis
const HexagonalRadar = () => {
    const { language } = useLanguage()
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    // Labels for the 6 axes - shorter versions to prevent collision
    const labels = language === 'en'
        ? ['GI Stability', 'Immunity', 'Absorption', 'Anti-allergy', 'Nutrition', 'Regularity']
        : ['腸胃穩定性', '免疫防護力', '消化吸收力', '抗過敏指數', '營養利用率', '排便規律性']

    // Sample data values (0-5 scale, normalized to 0-1 for rendering)
    const dataValues = [4.2, 3.8, 4.5, 3.2, 4.0, 4.8]
    const maxValue = 5

    // Generate hexagon points - centered in larger viewBox
    const centerX = 140
    const centerY = 110
    const maxRadius = 60

    const getHexPoint = (index: number, radius: number) => {
        const angle = (Math.PI / 3) * index - Math.PI / 2
        return {
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        }
    }

    // Generate grid hexagons (3 levels)
    const gridLevels = [1, 0.66, 0.33]

    // Generate data polygon points
    const dataPoints = dataValues.map((val, i) => {
        const radius = (val / maxValue) * maxRadius
        return getHexPoint(i, radius)
    })
    const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'

    // Label positioning with better offsets to prevent cutoff
    const getLabelPosition = (i: number) => {
        const labelRadius = maxRadius + 28
        const point = getHexPoint(i, labelRadius)
        let dx = 0
        let dy = 0

        // Adjust positions based on index to prevent cutoff
        if (i === 0) { dy = -6 } // top
        else if (i === 1) { dx = 8; dy = 0 } // top-right
        else if (i === 2) { dx = 8; dy = 6 } // bottom-right
        else if (i === 3) { dy = 14 } // bottom
        else if (i === 4) { dx = -8; dy = 6 } // bottom-left
        else if (i === 5) { dx = -8; dy = 0 } // top-left

        const anchor = i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end'

        return { x: point.x + dx, y: point.y + dy, anchor }
    }

    return (
        <div className="relative w-full h-full flex items-center justify-center p-2">
            <svg viewBox="0 0 280 220" className="w-full h-full overflow-visible">
                {/* Animated grid hexagons */}
                {gridLevels.map((level, levelIdx) => {
                    const points = [0, 1, 2, 3, 4, 5].map(i => getHexPoint(i, maxRadius * level))
                    const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'
                    return (
                        <motion.path
                            key={levelIdx}
                            d={path}
                            fill="none"
                            stroke="#e5e5e5"
                            strokeWidth="1"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.8, delay: levelIdx * 0.2 }}
                        />
                    )
                })}

                {/* Animated axis lines */}
                {[0, 1, 2, 3, 4, 5].map(i => {
                    const point = getHexPoint(i, maxRadius)
                    const isHovered = hoveredIndex === i
                    return (
                        <motion.line
                            key={i}
                            x1={centerX}
                            y1={centerY}
                            x2={point.x}
                            y2={point.y}
                            stroke={isHovered ? "#FEAD18" : "#e5e5e5"}
                            strokeWidth={isHovered ? 2 : 1}
                            strokeOpacity={isHovered ? 1 : 0.5}
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.3 }}
                        />
                    )
                })}

                {/* Data polygon with glow effect */}
                <motion.path
                    d={dataPath}
                    fill="rgba(254, 173, 24, 0.15)"
                    stroke="#FEAD18"
                    strokeWidth="2.5"
                    filter="drop-shadow(0 0 6px rgba(254, 173, 24, 0.4))"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
                />

                {/* Animated data points with interactive hover */}
                {dataPoints.map((point, i) => {
                    const isHovered = hoveredIndex === i
                    return (
                        <g
                            key={i}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            style={{ cursor: 'pointer' }}
                        >
                            {/* Hit area for easier hovering */}
                            <circle cx={point.x} cy={point.y} r="15" fill="transparent" />

                            {/* Pulse ring */}
                            <motion.circle
                                cx={point.x}
                                cy={point.y}
                                r="8"
                                fill="none"
                                stroke="#FEAD18"
                                strokeWidth="1"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.6, 0, 0.6]
                                }}
                                transition={{
                                    delay: 1.5 + i * 0.15,
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                            {/* Main point */}
                            <motion.circle
                                cx={point.x}
                                cy={point.y}
                                r={isHovered ? 7 : 5}
                                fill={isHovered ? "#FEAD18" : "#FEAD18"}
                                stroke="white"
                                strokeWidth={isHovered ? 3 : 2}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                            />

                            {/* Tooltip Value on Hover */}
                            <AnimatePresence>
                                {isHovered && (
                                    <motion.g
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 5 }}
                                    >
                                        <rect
                                            x={point.x - 14}
                                            y={point.y - 28}
                                            width="28"
                                            height="20"
                                            rx="4"
                                            fill="#FEAD18"
                                        />
                                        <polygon points={`${point.x - 5},${point.y - 9} ${point.x + 5},${point.y - 9} ${point.x},${point.y - 4}`} fill="#FEAD18" />
                                        <text
                                            x={point.x}
                                            y={point.y - 14}
                                            textAnchor="middle"
                                            fill="white"
                                            fontSize="10"
                                            fontWeight="bold"
                                        >
                                            {dataValues[i]}
                                        </text>
                                    </motion.g>
                                )}
                            </AnimatePresence>
                        </g>
                    )
                })}

                {/* Interactive Labels */}
                {[0, 1, 2, 3, 4, 5].map(i => {
                    const pos = getLabelPosition(i)
                    const isHovered = hoveredIndex === i
                    return (
                        <motion.text
                            key={i}
                            x={pos.x}
                            y={pos.y}
                            textAnchor={pos.anchor as "start" | "middle" | "end"}
                            className={`cursor-pointer text-[9px] font-medium transition-colors duration-200 ${isHovered ? 'fill-[#FEAD18] font-bold' : 'fill-zinc-600'}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, scale: isHovered ? 1.1 : 1 }}
                            transition={{ duration: 0.2 }}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {labels[i]}
                        </motion.text>
                    )
                })}
            </svg>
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

// Gait Analysis Visualization Component
const GaitAnalysis = () => {
    const { language } = useLanguage()

    const analysisData = [
        { label: language === 'en' ? 'Front Left' : '左前腿', angle: 142, status: 'normal' },
        { label: language === 'en' ? 'Front Right' : '右前腿', angle: 138, status: 'warning' },
        { label: language === 'en' ? 'Rear Left' : '左後腿', angle: 156, status: 'normal' },
        { label: language === 'en' ? 'Rear Right' : '右後腿', angle: 151, status: 'normal' },
    ]

    return (
        <div className="relative w-full h-full flex flex-col p-3 gap-2">
            {/* Header */}
            <div className="flex items-center gap-2">
                <motion.div
                    className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FEAD18]/20 to-[#FEAD18]/5 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                >
                    <span className="text-base">🐕</span>
                </motion.div>
                <div>
                    <div className="text-xs font-semibold text-zinc-800">
                        {language === 'en' ? 'Live Analysis' : '即時分析'}
                    </div>
                    <div className="flex items-center gap-1">
                        <motion.div
                            className="w-1.5 h-1.5 rounded-full bg-green-500"
                            animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                        <span className="text-[10px] text-zinc-500">
                            {language === 'en' ? 'Recording' : '錄製中'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Joint Analysis Grid */}
            <div className="grid grid-cols-2 gap-1.5 flex-1">
                {analysisData.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.03, y: -2 }}
                        transition={{ delay: 0.1 * i, type: "spring", stiffness: 400 }}
                        className={`relative p-2 rounded-lg border cursor-pointer ${item.status === 'warning'
                            ? 'bg-[#FEAD18]/5 border-[#FEAD18]/30'
                            : 'bg-white border-zinc-100 hover:border-zinc-200'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-medium text-zinc-600">{item.label}</span>
                            <motion.div
                                className={`w-1.5 h-1.5 rounded-full ${item.status === 'warning' ? 'bg-[#FEAD18]' : 'bg-green-500'}`}
                                animate={item.status === 'warning' ? { scale: [1, 1.5, 1] } : {}}
                                transition={{ duration: 1, repeat: Infinity }}
                            />
                        </div>
                        <div className="flex items-baseline gap-0.5">
                            <motion.span
                                className={`text-base font-bold ${item.status === 'warning' ? 'text-[#FEAD18]' : 'text-zinc-800'}`}
                                whileHover={{ scale: 1.1 }}
                            >
                                {item.angle}°
                            </motion.span>
                            <span className="text-[8px] text-zinc-400">ROM</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Alert Banner */}
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 bg-[#FEAD18]/10 border border-[#FEAD18]/20 rounded-lg px-2 py-1.5 cursor-pointer"
            >
                <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <AlertCircle className="w-3 h-3 text-[#FEAD18] shrink-0" />
                </motion.div>
                <span className="text-[10px] font-medium text-zinc-700 truncate">
                    {language === 'en' ? 'Abnormal ROM on Front Right' : '右前腿異常'}
                </span>
            </motion.div>
        </div>
    )
}


const StoolSmartReport = () => {
    const { language } = useLanguage()

    const metrics = [
        { label: 'Color', labelZh: '顏色', value: 'Brown', valueZh: '棕色', hasColor: true },
        { label: 'Form', labelZh: '型態', value: 'Normal', valueZh: '正常' },
        { label: 'Blood', labelZh: '血液', value: 'Negative', valueZh: '陰性', isGreen: true },
        { label: 'Mucus', labelZh: '黏液', value: 'Negative', valueZh: '陰性', isGreen: true },
    ]

    return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Paper Document */}
            <motion.div
                initial={{ y: 10, opacity: 0, rotateX: 10 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                whileHover={{ y: -5, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative bg-white rounded-lg shadow-xl border border-zinc-200 w-full max-w-[280px] overflow-hidden cursor-pointer"
                style={{
                    boxShadow: '0 4px 24px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
                }}
            >
                {/* Paper texture lines */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 23px, #000 24px)',
                }} />

                {/* Report Header */}
                <div className="relative border-b border-zinc-100 px-4 py-3 bg-gradient-to-r from-zinc-50 to-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <motion.div
                                className="w-6 h-6 rounded bg-[#FEAD18]/20 flex items-center justify-center"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Activity className="w-3.5 h-3.5 text-[#FEAD18]" />
                            </motion.div>
                            <div>
                                <div className="text-[10px] font-bold text-zinc-800 uppercase tracking-wider">
                                    {language === 'en' ? 'Stool Analysis' : '糞便分析報告'}
                                </div>
                                <div className="text-[8px] text-zinc-400">#RPT-2024-0892</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[8px] text-zinc-400">Date</div>
                            <div className="text-[9px] font-medium text-zinc-600">Jan 12, 2026</div>
                        </div>
                    </div>
                </div>

                {/* Report Body */}
                <div className="relative p-4 space-y-3">
                    {/* Bristol Type Result */}
                    <motion.div
                        className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <motion.div
                            className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center shadow-sm"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <span className="text-white text-lg font-bold">4</span>
                        </motion.div>
                        <div>
                            <div className="text-[10px] text-green-600 font-medium">Bristol Type</div>
                            <div className="text-sm font-bold text-green-700">
                                {language === 'en' ? 'Smooth & Soft' : '光滑柔軟'}
                            </div>
                        </div>
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />
                        </motion.div>
                    </motion.div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-2">
                        {metrics.map((metric, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * i }}
                                whileHover={{ scale: 1.05, backgroundColor: '#fafafa' }}
                                className="p-2 bg-zinc-50 rounded-lg cursor-pointer transition-colors"
                            >
                                <div className="text-[8px] text-zinc-400 uppercase tracking-wide">
                                    {language === 'en' ? metric.label : metric.labelZh}
                                </div>
                                <div className={`text-xs font-semibold flex items-center gap-1 ${metric.isGreen ? 'text-green-600' : 'text-zinc-700'}`}>
                                    {metric.hasColor && <span className="w-2 h-2 rounded-full bg-amber-700" />}
                                    {language === 'en' ? metric.value : metric.valueZh}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Overall Status */}
                    <motion.div
                        className="flex items-center gap-2 pt-2 border-t border-dashed border-zinc-200"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <span className="text-[10px] text-zinc-500">
                            {language === 'en' ? 'Overall:' : '整體狀況:'}
                        </span>
                        <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                            <motion.span
                                className="w-1.5 h-1.5 rounded-full bg-green-500"
                                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                            {language === 'en' ? 'Healthy' : '健康'}
                        </span>
                    </motion.div>
                </div>

                {/* Paper fold effect */}
                <motion.div
                    className="absolute top-0 right-0 w-6 h-6 bg-gradient-to-br from-zinc-100 to-zinc-200"
                    style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
                    whileHover={{ scale: 1.2 }}
                />
            </motion.div>
        </div>
    )
}

export function Features() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    return (
        <section id="features" className="relative z-10 max-w-7xl sm:px-6 lg:px-8 mr-auto ml-auto pt-24 pr-4 pb-20 pl-4 bg-white">
            <div className="flex flex-col items-center justify-center gap-4 mb-20 text-center">
                <div className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 text-sm font-medium text-zinc-600 mb-2">
                    {t.features.badge}
                </div>
                <h2 className="sm:text-5xl md:text-6xl text-4xl font-bold text-zinc-900 tracking-tighter">
                    {t.features.title}
                </h2>
                <p className="sm:text-lg max-w-[60ch] text-base text-zinc-500 mt-4 mx-auto">
                    {t.features.description}
                </p>
            </div>

            <div className="space-y-6">
                {/* Row 1: 2/3 - 1/3 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Large feature (2/3) - DNA Gut Analysis */}
                    <div
                        className="group relative lg:col-span-2 ring-1 ring-zinc-200 md:p-10 overflow-hidden bg-white border-zinc-200 rounded-3xl pt-8 pr-6 pb-6 pl-6 shadow-sm flex flex-col md:flex-row gap-8 items-center hover:shadow-2xl hover:shadow-[#FEAD18]/10"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -left-10 -top-16 h-64 w-64 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                        />

                        <div className="relative z-10 flex-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-10 w-10 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                    <Dna className="h-5 w-5 text-[#FEAD18]" />
                                </div>
                                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-900">{t.features.dnaTitle}</h3>
                            </div>
                            <p className="text-zinc-500 text-sm md:text-base mb-6">
                                {t.features.dnaDescription}
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-2 text-sm text-zinc-500">
                                    <Activity className="w-4 h-4 text-[#FEAD18]" />
                                    <span>{t.features.metabolismTracking}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-zinc-500">
                                    <ShieldCheck className="w-4 h-4 text-[#FEAD18]" />
                                    <span>{t.features.immuneAnalysis}</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual Playground */}
                        <div className="relative w-full md:w-80 h-72 flex items-center justify-center overflow-hidden">
                            <HexagonalRadar />
                        </div>
                    </div>

                    {/* Small card (1/3) - Vomit Analysis */}
                    <div className="lg:col-span-1">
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
                                    <h3 className="text-xl font-semibold tracking-tight text-zinc-900">{t.features.vomitTitle}</h3>
                                </div>
                                <p className="text-sm text-zinc-500">{t.features.vomitDescription}</p>
                            </div>

                            <div className="relative z-10 flex-1 min-h-[160px] flex items-center justify-center">
                                <VomitComposition />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 2: 1/3 - 2/3 (reversed) */}
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Small card (1/3) - Gait Analysis */}
                    <div className="lg:w-[35%]">
                        <article className="relative bg-white border-zinc-200 border rounded-3xl p-6 h-full shadow-sm flex flex-col overflow-hidden hover:shadow-2xl hover:shadow-[#FEAD18]/10 transition-shadow duration-500 group">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute -left-10 -bottom-10 h-40 w-40 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                            />
                            <div className="relative z-10 flex items-center gap-3 mb-3">
                                <div className="h-10 w-10 shrink-0 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                    <Footprints className="h-5 w-5 text-[#FEAD18]" />
                                </div>
                                <h3 className="text-zinc-900 text-xl tracking-tight font-semibold">{t.features.gaitTitle}</h3>
                            </div>
                            <p className="relative z-10 text-sm text-zinc-500 mb-4 line-clamp-2">
                                {t.features.gaitDescription}
                            </p>

                            <div className="relative z-10 flex-1 min-h-[180px] bg-zinc-50 rounded-xl border border-zinc-100 overflow-hidden">
                                <GaitAnalysis />
                            </div>
                        </article>
                    </div>

                    {/* Large feature (2/3) - Stool Analysis */}
                    <div className="lg:w-[65%]">
                        <div
                            className="group relative ring-1 ring-zinc-200 md:p-10 overflow-hidden bg-white border-zinc-200 rounded-3xl pt-8 pr-6 pb-6 pl-6 shadow-sm flex flex-col md:flex-row gap-6 items-center hover:shadow-2xl hover:shadow-[#FEAD18]/10 h-full"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                                className="absolute -right-10 -top-16 h-64 w-64 bg-[#FEAD18]/10 rounded-full blur-3xl opacity-60 group-hover:opacity-80"
                            />

                            <div className="relative z-10 flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="h-10 w-10 rounded-xl bg-[#FEAD18]/10 ring-1 ring-[#FEAD18]/20 flex items-center justify-center">
                                        <Activity className="h-5 w-5 text-[#FEAD18]" />
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-900">{t.features.stoolTitle}</h3>
                                </div>
                                <p className="text-zinc-500 text-sm md:text-base">
                                    {t.features.stoolDescription}
                                </p>
                            </div>

                            {/* Visual Playground */}
                            <div className="relative w-full md:w-72 h-72 flex items-center justify-center overflow-visible shrink-0">
                                <StoolSmartReport />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
