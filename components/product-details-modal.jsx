"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { OrderFormModal } from "./order-form-modal"
import { Heart, ShoppingCart, Star, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react"
import { useFavoritesContext } from "@/contexts/favorites-context"

export function ProductDetailsModal({ product, isOpen, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false)
  const { toggleFavorite, isFavorite } = useFavoritesContext()

  if (!product) return null

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const handleFavoriteClick = () => toggleFavorite(product)

  const handleOrderNow = () => setIsOrderFormOpen(true)

  const handleOrderSubmit = (orderData, product, quantity) => {
    console.log("Order submitted:", { orderData, product, quantity })
  }

  const increaseQuantity = () => setQuantity((prev) => prev + 1)

  const decreaseQuantity = () => setQuantity((prev) => Math.max(1, prev - 1))

  const isProductFavorite = isFavorite(product.id)

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="w-full max-w-5xl max-h-[95vh] overflow-y-auto  scrollbar-hide p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="sr-only">Product Details</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden  scrollbar-hide rounded-lg bg-muted">
                <img
                  src={product.images[currentImageIndex] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </>
                )}

                {product.images.length > 1 && (
                  <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs sm:text-sm">
                    {currentImageIndex + 1} / {product.images.length}
                  </div>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto  scrollbar-hide pb-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded border-2 overflow-hidden ${
                        index === currentImageIndex ? "border-primary" : "border-border"
                      }`}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{product.brand}</Badge>
                  <Button variant="ghost" size="icon" onClick={handleFavoriteClick}>
                    <Heart className={`h-6 w-6 ${isProductFavorite ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold">{product.name}</h1>
                <p className="text-muted-foreground text-sm sm:text-base">{product.description}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium">{product.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-3xl font-bold text-primary">RS {product.price}</span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-lg text-muted-foreground line-through">RS {product.originalPrice}</span>
                      <Badge variant="destructive">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    </>
                  )}
                </div>
                {!product.inStock && <Badge variant="secondary">Out of Stock</Badge>}
              </div>

              <Separator />

              {/* Features */}
              <div className="space-y-3">
                <h3 className="font-semibold">Key Features</h3>
                <ul className="space-y-2 text-sm sm:text-base">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              {/* Quantity and Actions */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-medium">Quantity:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <Button variant="ghost" size="icon" onClick={decreaseQuantity} disabled={quantity <= 1}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={increaseQuantity}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full text-base sm:text-lg py-4 sm:py-6" disabled={!product.inStock} onClick={handleOrderNow}>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {product.inStock ? "Order Now" : "Out of Stock"}
                  </Button>

                 
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total:</span>
                    <span className="text-lg sm:text-xl font-bold text-primary">
                      Rs  {(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Category:</span>
                  <span>{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>Brand:</span>
                  <span>{product.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span>Availability:</span>
                  <span className={product.inStock ? "text-green-600" : "text-red-600"}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <OrderFormModal
        product={product}
        quantity={quantity}
        isOpen={isOrderFormOpen}
        onClose={() => setIsOrderFormOpen(false)}
        onSubmitOrder={handleOrderSubmit}
      />
    </>
  )
}
