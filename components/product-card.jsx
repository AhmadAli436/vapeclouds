"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { QuickOrderButton } from "./quick-order-button"
import { Heart, ShoppingCart, Star, Eye, MessageCircle } from "lucide-react"
import { useFavoritesContext } from "@/contexts/favorites-context"

export function ProductCard({ product, onViewDetails, onAddToCart }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { toggleFavorite, isFavorite } = useFavoritesContext()

  const handleFavoriteClick = () => {
    toggleFavorite(product)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const isProductFavorite = isFavorite(product.id)

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 bg-card border-border/50">
      <CardContent className="p-0">
        {/* Image Section */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.images[currentImageIndex] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Image Navigation */}
          {product.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ‹
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ›
              </button>
            </>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.originalPrice > product.price && (
              <Badge variant="destructive" className="text-xs">
                SALE
              </Badge>
            )}
            {!product.inStock && (
              <Badge variant="secondary" className="text-xs">
                OUT OF STOCK
              </Badge>
            )}
          </div>

          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-2 right-2 bg-white/90 hover:bg-white ${
              isProductFavorite ? "text-red-500" : "text-gray-600"
            }`}
            onClick={handleFavoriteClick}
          >
            <Heart className={`h-4 w-4 ${isProductFavorite ? "fill-current" : ""}`} />
          </Button>

          {/* Quick Actions */}
          <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="secondary" size="icon" onClick={() => onViewDetails?.(product)}>
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 space-y-3">
          {/* Brand */}
          <div className="text-sm text-muted-foreground font-medium">{product.brand}</div>

          {/* Name */}
          <h3 className="font-semibold text-lg leading-tight text-balance">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">RS {product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">RS {product.originalPrice}</span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            

            <QuickOrderButton product={product} className="w-full" disabled={!product.inStock}>
              <MessageCircle className="h-4 w-4 mr-2" />
              Order via WhatsApp
            </QuickOrderButton>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
