"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Menu, X, Phone, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import { useFavoritesContext } from "@/contexts/favorites-context"
import { FavoritesModal } from "./favorites-modal"
import Image from "next/image"

export function Header({ onViewDetails, onAddToCart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [cartCount] = useState(0)
  const { favoritesCount } = useFavoritesContext()

  const handleCallNow = () => {
    const businessPhone = "+15551234567" // Replace with your business phone number
    window.location.href = `tel:${businessPhone}`
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <a href="#home" className="flex items-center space-x-2">
                <Image
                  src="/logo.png" // Place your logo inside the public/ folder
                  alt="Vape & Clouds Logo"
                  width={40} // adjust size as needed
                  height={40}
                  className="rounded-md"
                />
                <span className="hidden sm:inline text-xl font-bold text-primary">
                  VAPE & CLOUDS
                </span>
              </a>
            </div>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#products" className="text-foreground hover:text-primary transition-colors">
                Products
              </a>
              <a href="#brands" className="text-foreground hover:text-primary transition-colors">
                Brands
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {/* Theme Toggle */}
              <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>

              {/* Favorites */}
              <Button variant="ghost" size="icon" className="relative" onClick={() => setIsFavoritesOpen(true)}>
                <Heart className="h-4 w-4" />
                {favoritesCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">{favoritesCount}</Badge>
                )}
              </Button>

              {/* Cart */}
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">{cartCount}</Badge>
                )}
              </Button>

              {/* Call Button */}
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent" onClick={handleCallNow}>
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>

              {/* Mobile Menu Toggle */}
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-border/40 py-4">
              <nav className="flex flex-col space-y-2">
                <a href="#home" className="text-foreground hover:text-primary transition-colors py-2">
                  Home
                </a>
                <a href="#products" className="text-foreground hover:text-primary transition-colors py-2">
                  Products
                </a>
                <a href="#brands" className="text-foreground hover:text-primary transition-colors py-2">
                  Brands
                </a>
                <a href="#contact" className="text-foreground hover:text-primary transition-colors py-2">
                  Contact
                </a>
                <Button variant="outline" size="sm" className="w-fit mt-2 bg-transparent" onClick={handleCallNow}>
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        onViewDetails={onViewDetails}
        onAddToCart={onAddToCart}
      />
    </>
  )
}
