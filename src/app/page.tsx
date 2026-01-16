import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { Workflow } from "@/components/Workflow"
import { About } from "@/components/About"
import { Collaboration } from "@/components/Collaboration"
import { Footer } from "@/components/Footer"
import { LanguageSelector } from "@/components/LanguageSelector"

import { FAQ } from "@/components/FAQ"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Language Selector - Fixed position top right, aligned with navbar */}
      <div className="fixed top-8 right-6 z-50">
        <LanguageSelector />
      </div>

      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Workflow />
        <FAQ />
        <Collaboration />
      </main>
      <Footer />
    </div>
  )
}
