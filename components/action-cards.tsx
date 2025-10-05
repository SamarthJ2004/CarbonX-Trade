import { ArrowUpRight, Shield, Users, BarChart3, Leaf, Coins } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"

export function ActionCards() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Cards Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* List Carbon Project Card */}
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-2 hover:border-green-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent" />
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-green-500/10">
                  <Leaf className="h-6 w-6 text-green-500" />
                </div>
                <CardTitle className="text-2xl">List Carbon Project</CardTitle>
              </div>
              <CardDescription className="text-base">
                {
                  "Tokenize your verified carbon offset activities such as reforestation, renewable energy, or waste reduction. Enable transparent trading of your carbon credits on-chain."
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  {"Blockchain-based verification"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {"Access global carbon buyers"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BarChart3 className="h-4 w-4" />
                  {"Live market valuation"}
                </div>
              </div>
              <Link href="/list-asset">
                <Button className="w-full gap-2 group-hover:gap-3 transition-all">
                  List Project
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Buy Carbon Credits Card */}
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-2 hover:border-green-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent" />
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-green-500/10">
                  <Coins className="h-6 w-6 text-green-500" />
                </div>
                <CardTitle className="text-2xl">Buy Carbon Credits</CardTitle>
              </div>
              <CardDescription className="text-base">
                {
                  "Purchase certified carbon credits directly from verified environmental projects. Offset your emissions and support sustainability initiatives globally."
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  {"Verified and traceable credits"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {"Support global sustainability"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BarChart3 className="h-4 w-4" />
                  {"Transparent pricing and metrics"}
                </div>
              </div>
              <Link href="/browse-tokens">
                <Button className="w-full gap-2 group-hover:gap-3 transition-all">
                  Browse Credits
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">2.5M+</div>
            <div className="text-sm text-muted-foreground">Carbon Credits Traded</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">800+</div>
            <div className="text-sm text-muted-foreground">Verified Projects</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">99%</div>
            <div className="text-sm text-muted-foreground">Verification Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">75+</div>
            <div className="text-sm text-muted-foreground">Countries Supported</div>
          </div>
        </div>
      </div>
    </section>
  )
}
