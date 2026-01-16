import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { About } from "@/components/About"
import { LanguageSelector } from "@/components/LanguageSelector"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Language Selector - Fixed position top right, aligned with navbar */}
            <div className="fixed top-8 right-6 z-50">
                <LanguageSelector />
            </div>

            <Navbar />
            <main className="pt-20">
                <About />
            </main>
            <Footer />
        </div>
    )
}
