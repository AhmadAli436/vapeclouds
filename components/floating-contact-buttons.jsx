"use client"

import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"

export function FloatingContactButtons() {
  const businessPhone = "+15551234567" // Replace with your business phone number
  const whatsappNumber = "1234567890" // Replace with your WhatsApp number

  const handleCall = () => {
    window.location.href = `tel:${businessPhone}`
  }

  const handleWhatsApp = () => {
    const message = "Hi! I'm interested in your vape products. Can you help me?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <Button
        onClick={handleWhatsApp}
        className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Call Button */}
      <Button
        onClick={handleCall}
        className="h-14 w-14 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        size="icon"
      >
        <Phone className="h-6 w-6" />
      </Button>
    </div>
  )
}
