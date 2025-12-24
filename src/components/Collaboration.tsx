"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Handshake } from "lucide-react"

export function Collaboration() {
    return (
        <section className="py-24 bg-zinc-900 text-zinc-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 mb-8">
                        <Handshake className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                        企業合作
                    </h2>
                    <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10">
                        我們歡迎各界合作夥伴。無論是獸醫診所、寵物保險還是寵物用品品牌，讓我們攜手提升寵物健康福祉。
                    </p>
                    <Button size="lg" className="bg-[#FFD13A] text-zinc-900 hover:bg-[#FFD13A]/90 rounded-full h-14 px-8 text-base">
                        成為合作夥伴
                    </Button>
                </motion.div>
            </div>
        </section>
    )
}
