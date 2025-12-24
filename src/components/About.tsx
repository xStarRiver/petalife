"use client"

import { motion } from "framer-motion"

export function About() {
    return (
        <section id="about" className="py-24 bg-zinc-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl mb-6">
                            關於 Petalife
                        </h2>
                        <div className="space-y-4 text-lg text-zinc-600 leading-relaxed">
                            <p>
                                在 Petalife，<strong className="text-zinc-900">科學誠信</strong>是我們一切工作的核心。
                            </p>
                            <p>
                                我們致力於提供僅基於證據、可靠且實用的解決方案，以提升全球寵物獸醫護理的標準。我們相信，透過科技的力量，可以讓寵物主更輕鬆地了解毛孩的身體狀況，即早發現潛在問題。
                            </p>
                            <p>
                                我們的團隊由獸醫專家與 AI 工程師組成，共同打造出這款能真正改變寵物照護方式的創新工具。
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-200 shadow-xl"
                    >
                        {/* Placeholder for About Image or Video */}
                        <div className="absolute inset-0 flex items-center justify-center bg-zinc-100">
                            <span className="text-zinc-400 font-medium">About Us Image / Video</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
