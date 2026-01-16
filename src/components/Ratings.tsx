"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { Star, Cat, Dog } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

// Pet avatar data with alternating dogs and cats
const petAvatars = [
    { type: 'dog', emoji: '🐕', bgColor: 'bg-amber-100' },
    { type: 'cat', emoji: '🐱', bgColor: 'bg-pink-100' },
    { type: 'dog', emoji: '🐶', bgColor: 'bg-orange-100' },
    { type: 'cat', emoji: '😺', bgColor: 'bg-purple-100' },
    { type: 'dog', emoji: '🦮', bgColor: 'bg-yellow-100' },
]

export function Ratings() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    return (
        <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
                {petAvatars.map((pet, i) => (
                    <motion.div
                        key={i}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`relative h-10 w-10 rounded-full border-2 border-white overflow-hidden ${pet.bgColor} flex items-center justify-center shadow-sm`}
                    >
                        <span className="text-lg">{pet.emoji}</span>
                    </motion.div>
                ))}
            </div>
            <div className="flex flex-col gap-0.5">
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                </div>
                <span className="text-sm font-medium text-zinc-600">
                    {t.ratings.trustedBy}
                </span>
            </div>
        </div>
    )
}
