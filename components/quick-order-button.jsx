"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { OrderFormModal } from "./order-form-modal"
import { MessageCircle } from "lucide-react"

export function QuickOrderButton({ product, className, children }) {
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false)
  const [quantity] = useState(1)

  const handleOrderSubmit = (orderData, product, quantity) => {
    console.log("Quick order submitted:", { orderData, product, quantity })
  }

  return (
    <>
      <Button className={className} onClick={() => setIsOrderFormOpen(true)} disabled={!product.inStock}>
        {children || (
          <>
            <MessageCircle className="h-4 w-4 mr-2" />
            Quick Order
          </>
        )}
      </Button>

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
