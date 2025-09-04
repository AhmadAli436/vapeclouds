"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SmokeEffect } from "./smoke-effect"
import { ArrowRight, Zap, Shield, Truck } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20"
    >
      {/* Smoke Effect Background */}
      <SmokeEffect />

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm font-medium">
                <Zap className="h-3 w-3 mr-1" />
                Premium Vaping Experience
              </Badge>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
                VAPE & <span className="text-primary float-animation">CLOUDS</span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground text-pretty max-w-2xl">
                Discover the finest collection of premium vapes, e-cigarettes, and accessories. Quality you can trust,
                flavors you'll love.
              </p>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-primary" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Zap className="h-4 w-4 text-primary" />
                <span>Latest Technology</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="text-lg px-8 py-6">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                View Products
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10 float-animation">
              <img
                src="/modern-premium-vape-device-with-smoke-effects.jpg"
                alt="Premium Vape Device"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl scale-110 opacity-50" />
          </div>
        </div>
      </div>
    </section>
  )
}
