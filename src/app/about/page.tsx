import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { About } from "@/components/About"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-[calc(var(--announcement-bar-h)+5rem)]">
                <About />
            </main>
            <Footer />
        </div>
    )
}
