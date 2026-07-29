import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
// import { MissionVisionSection } from "@/components/mission-vision-section"
import { FocusAreas } from "@/components/focus-areas"
import { GallerySection } from "@/components/gallery-section"
import { PartnersSection } from "@/components/partners-section"
import { ImpactStats } from "@/components/impact-stats"
import { DonateSection } from "@/components/donate-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navigation />
      <HeroSection />
      <ImpactStats />
      <AboutSection />
      {/* <MissionVisionSection /> */}
      <FocusAreas />
      <GallerySection />
      <PartnersSection />
      <ImpactStats />
      <DonateSection />
      <Footer />
    </main>
  )
}
