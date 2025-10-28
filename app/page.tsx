import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Resume } from "@/components/resume"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { AnimatedBackground } from "@/components/animated-background"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />
      <Hero />
      <About />
      <Resume />
      <Projects />
      <Contact />
    </main>
  )
}
