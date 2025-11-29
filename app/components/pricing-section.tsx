import { Check } from "lucide-react"

const pricingTiers = [
  {
    name: "Basic",
    price: "999",
    description: "Perfect for small projects and startups",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Contact form",
      "Basic SEO optimization",
      "SSL certificate",
      "1 month support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Standard",
    price: "2499",
    description: "Ideal for growing businesses",
    features: [
      "Up to 20 pages",
      "Advanced responsive design",
      "Custom CMS integration",
      "Full SEO optimization",
      "SSL certificate",
      "Analytics setup",
      "3 months support",
    ],
    cta: "Choose Plan",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "4999",
    description: "Enterprise-grade solutions",
    features: [
      "Unlimited pages",
      "Custom web application",
      "Database integration",
      "Advanced SEO + marketing",
      "SSL certificate",
      "Email integration",
      "Priority support (6 months)",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your web development needs. All plans include free consultation.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-xl border transition-all duration-300 ${
                tier.highlighted
                  ? "border-accent bg-card shadow-lg scale-105 lg:scale-110"
                  : "border-border bg-card hover:border-accent/50"
              }`}
            >
              {/* Most Popular Badge */}
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-accent px-4 py-1 rounded-full">
                    <span className="text-sm font-semibold text-background">Most Popular</span>
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Tier Name */}
                <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{tier.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-bold text-foreground">${tier.price}</span>
                  <span className="text-muted-foreground ml-2">/project</span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mb-8 ${
                    tier.highlighted
                      ? "bg-accent text-background hover:shadow-lg hover:shadow-accent/50"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  {tier.cta}
                </button>

                {/* Divider */}
                <div className="h-px bg-border mb-8"></div>

                {/* Features List */}
                <ul className="space-y-4">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Custom solutions available.{" "}
            <span className="text-accent cursor-pointer hover:underline">Contact our sales team</span> for enterprise
            pricing.
          </p>
        </div>
      </div>
    </section>
  )
}
export default PricingSection;