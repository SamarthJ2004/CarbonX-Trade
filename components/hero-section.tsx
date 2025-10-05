import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 text-sm font-medium mb-8">
          <Leaf className="h-4 w-4" />
          {"Empowering a Greener Future with Tokenized Carbon Credits"}
          <ArrowRight className="h-4 w-4" />
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
          The Future of
          <br />
          <span className="text-green-500">Carbon Credit Trading</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground text-balance max-w-3xl mx-auto mb-12">
          {
            "Buy, sell, and retire carbon credits with full transparency. Our blockchain-powered marketplace helps organizations offset their carbon footprint and support verified sustainability projects worldwide."
          }
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="gap-2 text-lg px-8 py-6">
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
            Browse Projects
          </Button>
        </div>
      </div>
    </section>
  )
}
