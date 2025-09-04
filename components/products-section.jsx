"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "./product-card"
import { ProductSlider } from "./product-slider"
import { ProductDetailsModal } from "./product-details-modal"
import { products, categories, brands } from "@/lib/products"
import { Grid, List, Filter } from "lucide-react"

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Products")
  const [selectedBrand, setSelectedBrand] = useState("All Brands")
  const [viewMode, setViewMode] = useState("grid") // grid or list
  const [showFilters, setShowFilters] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filter products
  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === "All Products" || product.category === selectedCategory
    const brandMatch = selectedBrand === "All Brands" || product.brand === selectedBrand
    return categoryMatch && brandMatch
  })

  // Featured products (first 6 for slider)
  const featuredProducts = products.slice(0, 6)

  const handleViewDetails = (product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product.name)
    // This will be implemented in the order flow task
  }

  const handleOrderNow = (product, quantity) => {
    console.log("Order now:", product.name, "Quantity:", quantity)
    // This will be implemented in the order flow task
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    
    <section id="products" className="py-16 bg-background">
      
      <div className="container mx-auto px-4 space-y-12">
        {/* Featured Products Slider */}
        <ProductSlider
          products={featuredProducts}
          title="Featured Products"
          onViewDetails={handleViewDetails}
          onAddToCart={handleAddToCart}
        />

        {/* All Products Section */}
        <div className="space-y-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-3xl font-bold text-balance">All Products</h2>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Categories */}
                <div className="space-y-3">
                  <h3 className="font-semibold">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Badge
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Brands */}
                <div className="space-y-3">
                  <h3 className="font-semibold">Brands</h3>
                  <div className="flex flex-wrap gap-2">
                    {brands.map((brand) => (
                      <Badge
                        key={brand}
                        variant={selectedBrand === brand ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => setSelectedBrand(brand)}
                      >
                        {brand}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div
            className={`grid gap-6 ${
              viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {/* No Products Found */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => {
                  setSelectedCategory("All Products")
                  setSelectedBrand("All Brands")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      <ProductDetailsModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onOrderNow={handleOrderNow}
      />
    </section>
  )
}
