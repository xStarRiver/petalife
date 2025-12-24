import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Workflow } from "@/components/Workflow"
import { About } from "@/components/About"
import { MediaAwards } from "@/components/MediaAwards"
import { Collaboration } from "@/components/Collaboration"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <About />
        <MediaAwards />
        <Collaboration />
      </main>
      <Footer />
    </div>
  )
}
