"use client"

import { ArrowDownRight, ArrowRight, Megaphone } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

/** Petalife crowdfunding campaign page on Lift Women. */
export const CROWDFUNDING_URL =
    "https://project.liftwomen.com/p/6a8294ee46ea9529d66290a0"

/**
 * Full-width crowdfunding announcement bar pinned to the very top of the page.
 *
 * Its height is driven by the `--announcement-bar-h` CSS variable so the fixed
 * Navbar (and the pages' top padding) always stay in sync with it. Rendered by
 * <Navbar />, so every page that has a navbar gets the bar automatically.
 */
export function AnnouncementBar() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    return (
        <div
            role="region"
            aria-label={t.announcementBar.ariaLabel}
            className="fixed inset-x-0 top-0 z-[60] h-[var(--announcement-bar-h)] bg-[linear-gradient(90deg,#FCB328_0%,#FD8735_50%,#FCB328_100%)] text-white"
        >
            <a
                href={CROWDFUNDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full w-full items-center justify-center gap-3 px-4 transition-[filter] duration-200 hover:brightness-105"
            >
                <Megaphone
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 -scale-x-100"
                    strokeWidth={2.2}
                />

                <span className="min-w-0 truncate text-xs font-bold md:text-sm">
                    <span className="md:hidden">{t.announcementBar.messageMobile}</span>
                    <span className="hidden md:inline">{t.announcementBar.message}</span>
                </span>

                <ArrowDownRight
                    aria-hidden="true"
                    className="hidden h-3.5 w-3.5 shrink-0 md:block"
                    strokeWidth={2.5}
                />
                <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2.2}
                />
            </a>
        </div>
    )
}
