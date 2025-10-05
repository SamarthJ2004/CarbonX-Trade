import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Leaf, Globe, Lock, BarChart3, Users } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Verified & Transparent",
      description:
        "Every carbon credit is verified through certified registries and recorded on the blockchain for full transparency.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Innovation",
      description:
        "Empowering sustainability through blockchain technology to support global decarbonization goals.",
    },
    {
      icon: Globe,
      title: "Global Marketplace",
      description:
        "Trade verified carbon credits with participants and projects from across the world, 24/7.",
    },
    {
      icon: Lock,
      title: "Regulatory Compliant",
      description:
        "Aligned with international carbon standards and compliance frameworks like Verra and Gold Standard.",
    },
    {
      icon: BarChart3,
      title: "Real-time Impact Tracking",
      description:
        "Monitor your carbon offset contributions and environmental impact with live analytics and dashboards.",
    },
    {
      icon: Users,
      title: "Community of Change-Makers",
      description:
        "Join a global network of organizations, individuals, and projects working toward a net-zero future.",
    },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">
            Why Choose CarbonChain?
          </h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            {
              "Our platform combines blockchain transparency with verified environmental impact — making carbon trading simple, secure, and sustainable."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border hover:border-green-500/20 transition-colors"
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <feature.icon className="h-5 w-5 text-green-500" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
