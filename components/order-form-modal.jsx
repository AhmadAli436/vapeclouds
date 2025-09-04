"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MessageCircle, User, MapPin, CreditCard, Phone } from "lucide-react"

export function OrderFormModal({ product, quantity, isOpen, onClose, onSubmitOrder }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!product) return null

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!formData.name || !formData.phone || !formData.address || !formData.paymentMethod) {
      alert("Please fill in all required fields")
      setIsSubmitting(false)
      return
    }

    const totalPrice = (product.price * quantity).toFixed(2)
    const message = `🛒 *New Order Request*\n\n📱 *Product Details:*\n• Product: ${product.name}\n• Brand: ${product.brand}\n• Price: RS${product.price}\n• Quantity: ${quantity}\n• Total: RS${totalPrice}\n\n👤 *Customer Details:*\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Address: ${formData.address}\n• Payment Method: ${formData.paymentMethod}\n\n💬 I want to order this product. Please confirm availability and delivery details.`

    const whatsappNumber = "1234567890" // Replace with your WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, "_blank")

    onSubmitOrder?.(formData, product, quantity)

    setFormData({
      name: "",
      phone: "",
      address: "",
      paymentMethod: "",
    })
    setIsSubmitting(false)
    onClose()
  }

  const totalPrice = (product.price * quantity).toFixed(2)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-md sm:max-w-lg md:max-w-xl max-h-[90vh] overflow-y-auto scrollbar-hide p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-green-600" />
            Complete Your Order
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-muted p-4 rounded-lg space-y-3">
            <h3 className="font-semibold text-lg">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Product:</span><span className="font-medium">{product.name}</span></div>
              <div className="flex justify-between"><span>Brand:</span><span>{product.brand}</span></div>
              <div className="flex justify-between"><span>Price:</span><span>RS{product.price}</span></div>
              <div className="flex justify-between"><span>Quantity:</span><span>{quantity}</span></div>
              <div className="flex justify-between font-semibold text-primary border-t pt-2"><span>Total:</span><span>${totalPrice}</span></div>
            </div>
          </div>

          {/* Order Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4" /> Full Name *
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full"
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full"
                required
              />
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Delivery Address *
              </Label>
              <Textarea
                id="address"
                placeholder="Enter your complete delivery address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                rows={3}
                className="w-full"
                required
              />
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" /> Payment Method *
              </Label>
              <Select
                value={formData.paymentMethod}
                onValueChange={(value) => handleInputChange("paymentMethod", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash on Delivery</SelectItem>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* WhatsApp Notice */}
            <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <MessageCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <div className="text-sm text-green-800 dark:text-green-200">
                  <p className="font-medium">WhatsApp Order</p>
                  <p>Your order details will be sent via WhatsApp for quick confirmation and delivery coordination.</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Send Order via WhatsApp"}
              <MessageCircle className="h-4 w-4 ml-2" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
