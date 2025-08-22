import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-background pt-16 md:pt-20 pb-16">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
        <div className="space-y-6 sm:space-y-8 bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center">
            Children of Christ
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto text-center">
            Everyone is a child of Christ. Our mission is to use the resources available to us—gifts, donations, time, and faith—to serve our neighbors and uplift our community in the spirit of Christ's love.
          </p>
          <div className="text-sm md:text-base text-muted-foreground bg-muted rounded-lg px-4 sm:px-6 py-2 sm:py-3 inline-block">
            <p>501(c)(3) nonprofit • EIN: 99-2902695 • All donations are tax-deductible</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Button
              asChild
              className="w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 shadow-lg text-primary-foreground font-bold text-base sm:text-lg py-4 px-8 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-0"
            >
              <Link href="#donate">Donate Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full sm:w-auto rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-lg font-bold text-base sm:text-lg py-4 px-8 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <Link href="#apply">Apply for Help</Link>
            </Button>
          </div>
        </div>
      </div>
      {/* Scroll indicator - Hidden on small screens */}
      <div className="absolute bottom-8 left-0 right-0 hidden md:flex justify-center animate-bounce">
        <ChevronDown className="h-8 w-8 text-muted-foreground" />
      </div>
    </section>
  )
}
