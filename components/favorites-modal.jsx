"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ProductCard } from "./product-card"
import { useFavoritesContext } from "@/contexts/favorites-context"
import { Heart, ShoppingBag } from "lucide-react"

export function FavoritesModal({ isOpen, onClose, onViewDetails, onAddToCart }) {
  const { favorites, clearFavorites } = useFavoritesContext()

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            My Favorites ({favorites.length})
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {favorites.length > 0 ? (
            <>
              {/* Clear All Button */}
              <div className="flex justify-end">
                <Button variant="outline" onClick={clearFavorites} className="bg-transparent">
                  Clear All Favorites
                </Button>
              </div>

              {/* Favorites Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={onViewDetails}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="text-center py-12 space-y-4">
              <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">No favorites yet</h3>
                <p className="text-muted-foreground">Start adding products to your favorites to see them here.</p>
              </div>
              <Button onClick={onClose} className="mt-4">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
