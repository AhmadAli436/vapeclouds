import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { ContactSection } from "@/components/contact-section"
import { FloatingContactButtons } from "@/components/floating-contact-buttons"
import { AboutSection } from "@/components/about-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection/>
      <ProductsSection />
      <ContactSection />
      <FloatingContactButtons />
    </main>
  )
}
