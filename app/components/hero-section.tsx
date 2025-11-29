"use client"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-20 lg:py-32">
          {/* Left Column - Content */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center w-fit px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 text-sm text-slate-300 hover:bg-slate-800 transition-colors">
              <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2" />
              Professional Web Solutions
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Transform Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Digital
                </span>{" "}
                Presence
              </h1>

              {/* Subtext */}
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed text-balance max-w-lg">
                We build high-performance, scalable web applications tailored to your business needs. From concept to
                launch, we deliver excellence at every step.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-colors duration-200 group">
                Get a Free Quote
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="inline-flex items-center justify-center px-8 py-3.5 border border-slate-600 hover:border-slate-500 text-white font-semibold rounded-full transition-colors duration-200 bg-slate-800/30 hover:bg-slate-800/50">
                View Our Work
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-blue-400">50+</p>
                <p className="text-sm text-slate-400">Projects Delivered</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-cyan-400">150+</p>
                <p className="text-sm text-slate-400">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-blue-400">8+</p>
                <p className="text-sm text-slate-400">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Column - Illustration Placeholder */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full h-full min-h-96">
              {/* Placeholder illustration with gradient frame */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                {/* Outer border with gradient */}
                <div className="absolute inset-0 rounded-2xl p-1 bg-gradient-to-br from-blue-500/20 to-cyan-500/10">
                  <div className="w-full h-full rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50" />
                </div>

                {/* Content area with placeholder graphic */}
                <div className="relative w-full h-full flex items-center justify-center p-8">
                  <div className="text-center space-y-4">
                    <svg viewBox="0 0 400 400" className="w-full h-auto max-w-sm opacity-80" fill="none">
                      {/* (SVG content unchanged) */}
                    </svg>

                    <p className="text-sm text-slate-400 mt-4">Your custom illustration here</p>
                  </div>
                </div>
              </div>

              {/* Floating accent cards */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-4 shadow-2xl transform hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-lg bg-slate-950/50 flex items-center justify-center">
                  <span className="text-xs text-slate-400">✓ Performance</span>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 border border-blue-800/30 p-4 shadow-2xl transform hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-lg bg-slate-950/50 flex items-center justify-center">
                  <span className="text-xs text-slate-400">✓ Scalable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default HeroSection;
