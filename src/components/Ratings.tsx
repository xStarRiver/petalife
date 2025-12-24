"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { Star } from "lucide-react"

export function Ratings() {
    return (
        <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
                <div className="relative h-10 w-10 rounded-full border-2 border-white overflow-hidden bg-white flex items-center justify-center">
                    <Image
                        src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=ffdfbf"
                        alt="Petalife Representative"
                        fill
                        className="object-cover"
                        unoptimized
                    />
                </div>
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="relative h-10 w-10 rounded-full border-2 border-white overflow-hidden bg-white">
                        <Image
                            src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i + 5}&backgroundColor=ffdfbf,ffd5dc,c0aede,d1d4f9,b6e3f4`}
                            alt={`User ${i}`}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                ))}
            </div>
            <div className="flex flex-col gap-0.5">
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                </div>
                <span className="text-sm font-medium text-zinc-600">
                    獲得 10,000+ 位飼主信賴
                </span>
            </div>
        </div>
    )
}
