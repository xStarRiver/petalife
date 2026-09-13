import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { Workflow } from "@/components/Workflow"
import { About } from "@/components/About"
import { Footer } from "@/components/Footer"

import { FAQ } from "@/components/FAQ"
import { CTA } from "@/components/CTA"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Workflow />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
