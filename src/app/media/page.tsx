import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { MediaAwards } from "@/components/MediaAwards"
import { LanguageSelector } from "@/components/LanguageSelector"

export default function MediaPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Language Selector - Fixed position top right */}
            <div className="fixed top-8 right-6 z-50">
                <LanguageSelector />
            </div>

            <Navbar />

            <main className="pt-24">
                {/* Page Header */}
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-4">
                        Media & Awards
                    </h1>
                    <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
                        See how Petalife is being recognized by industry leaders and trusted by pet owners worldwide.
                    </p>
                </div>

                <MediaAwards />
            </main>

            <Footer />
        </div>
    )
}
