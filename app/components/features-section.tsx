import { Code2, Zap, TrendingUp } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Code2,
      title: "Custom Websites",
      description: "Tailored web solutions built from scratch to match your unique business needs and brand identity.",
    },
    {
      icon: Zap,
      title: "Full-Stack Development",
      description: "End-to-end development expertise combining beautiful frontends with robust backend infrastructure.",
    },
    {
      icon: TrendingUp,
      title: "SEO Optimization",
      description: "Strategic optimization to boost your online visibility and drive organic traffic to your website.",
    },
  ]

  return (
    <section className="py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Services Tailored for Growth
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive web development solutions designed to elevate your digital presence
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative p-8 bg-card border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
              >
                {/* Icon Container */}
                <div className="mb-6 inline-flex">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg group-hover:from-primary/30 group-hover:to-accent/30 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                {/* Accent Line on Hover */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-accent to-transparent rounded-full w-0 group-hover:w-full transition-all duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
export default FeaturesSection;