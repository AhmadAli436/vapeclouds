"use client"

import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-16 bg-background">
      <div className="container mx-auto px-4 text-center space-y-8 max-w-3xl">
        {/* Logo at the top */}
        <div className="flex justify-center">
          <Image
            src="/logo.png" // put your logo in /public/logo.png
            alt="Vape & Clouds Logo"
            width={200}
            height={180}
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-primary">About Us</h2>

        {/* Text */}
        <p className="text-muted-foreground leading-relaxed">
          At <span className="font-semibold text-foreground">Vape & Clouds</span>, we’re passionate about
          delivering premium vaping experiences. From carefully curated products to trusted brands,
          our mission is to provide our customers with quality, variety, and exceptional service.  
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Whether you’re new to vaping or a seasoned enthusiast, our goal is to help you find the
          perfect device and flavors that match your lifestyle.
        </p>
      </div>
    </section>
  )
}
