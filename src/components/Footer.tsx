"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTranslation } from "@/lib/translations"

export function Footer() {
    const { language } = useLanguage()
    const t = useTranslation(language)

    return (
        <footer className="border-t border-zinc-200 bg-white pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12 mb-12">
                    <div className="col-span-2 md:col-span-1">
                        <span className="text-xl font-bold tracking-tight text-zinc-900">Petalife</span>
                        <p className="mt-4 text-sm text-zinc-500">
                            {t.footer.description}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">{t.footer.product}</h3>
                        <ul className="mt-4 space-y-3">
                            <li><Link href="/#features" className="text-sm text-zinc-600 hover:text-zinc-900">{t.footer.features}</Link></li>
                            <li><Link href="https://apps.apple.com/hk/app/petalife/id6748324822?l=en-GB" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-600 hover:text-zinc-900">{t.footer.download}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">{t.footer.company}</h3>
                        <ul className="mt-4 space-y-3">
                            <li><Link href="/about" className="text-sm text-zinc-600 hover:text-zinc-900">{t.footer.aboutUs}</Link></li>
                            <li><Link href="/media" className="text-sm text-zinc-600 hover:text-zinc-900">{t.footer.mediaCoverage}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">{t.footer.contactUs}</h3>
                        <ul className="mt-4 space-y-3">
                            <li><Link href="mailto:support@petalife.tech" className="text-sm text-zinc-600 hover:text-zinc-900">{t.footer.contact}</Link></li>
                            <li><Link href="mailto:support@petalife.tech" className="text-sm text-zinc-600 hover:text-zinc-900">{t.collaboration.title}</Link></li>
                            <li><Link href="https://www.linkedin.com/company/petalife/" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-600 hover:text-zinc-900">LinkedIn</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-zinc-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-zinc-500">© 2025 Petalife Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-sm text-zinc-500 hover:text-zinc-900">{t.footer.privacyPolicy}</Link>
                        <Link href="/terms" className="text-sm text-zinc-500 hover:text-zinc-900">{t.footer.termsOfService}</Link>
                        <Link href="/account-deletion" className="text-sm text-zinc-500 hover:text-zinc-900">{t.footer.accountDeletion}</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
