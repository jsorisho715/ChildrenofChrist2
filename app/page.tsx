import HeroSection from "@/components/HeroSection"
import KidTiles from "@/components/site/KidTiles"
import DonateSection from "@/components/DonateSection"
import ApplySection from "@/components/ApplySection"
import AboutSection from "@/components/AboutSection"
import TrustStrip from "@/components/site/TrustStrip"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <KidTiles />
      <DonateSection />
      <ApplySection />
      <AboutSection />
      <TrustStrip />
      <Footer />
    </main>
  )
}
