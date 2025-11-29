import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Anderson",
    title: "Founder, TechStart Co.",
    feedback:
      "Their web development expertise transformed our online presence. The results exceeded our expectations and our conversion rates increased significantly.",
    image: "/professional-woman-avatar.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    title: "CEO, Digital Solutions Inc.",
    feedback:
      "Exceptional attention to detail and customer service. They delivered our project on time and it's become a key asset for our business growth.",
    image: "/professional-man-avatar.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    title: "Marketing Director, Creative Agency",
    feedback:
      "Outstanding technical skills combined with great communication. Our website now performs beautifully and our team loves working with them.",
    image: "/professional-woman-avatar-2.jpg",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="w-full py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our satisfied clients have to say about their experience working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="border border-border rounded-lg p-8 bg-card hover:shadow-lg transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Feedback */}
              <p className="text-foreground mb-8 leading-relaxed text-sm md:text-base">
                &quot;{testimonial.feedback}&quot;
              </p>

              {/* Divider */}
              <div className="h-px bg-border mb-6" />

              {/* Profile */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-muted"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-muted-foreground text-xs">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default TestimonialsSection;